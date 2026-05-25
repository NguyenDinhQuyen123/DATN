# WMS Backend — Project Conventions

## 1. C# Code Conventions

- File name = Class name (exact match, case-sensitive)
- One class per file (except tightly coupled small records/classes)
- Namespace = `{Company}.{Project}.{Module}.{Layer}` (e.g., `WmsBackend.Shipments.Domain`)
- Usings: `System`, external packages, then `WmsBackend.*` (grouped, sorted alphabetically)
- Primary constructor syntax: `public class XxxHandler(IUserRepository repo) { }`
- File-scoped namespace: `namespace WmsBackend.Shipments.Domain;`
- Pattern matching over `as` casts
- Nullable reference types: `#nullable enable` on all files

## 2. Entity Conventions

```csharp
// File: Shipments/Domain/Entities/Shipment.cs
using Shared.Domain.Common;
using Shipments.Domain.Events;

namespace WmsBackend.Shipments.Domain.Entities;

// All entities inherit from BaseEntity (NOT IAggregateRoot)
// DomainEvents collection is inherited from BaseEntity via RaiseDomainEvent()
public class Shipment : BaseEntity
{
    // Private setters — mutation only through domain methods
    public string TrackingCode { get; private set; } = default!;

    // Factory method for creation
    public static Shipment Create(string trackingCode, string senderName, string senderPhone)
    {
        var shipment = new Shipment
        {
            TrackingCode = trackingCode,
            SenderName = senderName,
            SenderPhone = senderPhone,
            Status = ShipmentStatus.Created
        };
        // Domain events raised via BaseEntity.RaiseDomainEvent()
        shipment.RaiseDomainEvent(new ShipmentCreatedEvent(shipment.Id, trackingCode));
        return shipment;
    }

    // Domain mutation methods
    public void UpdateStatus(ShipmentStatus newStatus, string changedBy)
    {
        Status = newStatus;
        SetUpdated();
        RaiseDomainEvent(new ShipmentStatusChangedEvent(Id, Status, changedBy));
    }

    // Private parameterless constructor for EF Core
    private Shipment() { }
}

// File: Shipments/Domain/Events/ShipmentCreatedEvent.cs
// Domain event definition — placed in Domain/Events/
public record ShipmentCreatedEvent(Guid ShipmentId, string TrackingCode) : IDomainEvent;

// File: Shipments/Domain/Events/ShipmentStatusChangedEvent.cs
public record ShipmentStatusChangedEvent(Guid ShipmentId, ShipmentStatus NewStatus, string ChangedBy) : IDomainEvent;
```

## 3. Command/Query Conventions

```csharp
// Command — use record for immutability
public record CreateShipmentCommand(
    string TrackingCode,
    string SenderName,
    string SenderPhone,
    string SenderAddress,
    string ReceiverName,
    string ReceiverPhone,
    string ReceiverAddress,
    decimal WeightKg,
    string ProductName,
    string ProductType
) : IRequest<Result<Guid>>;

// Handler — primary constructor injection
public class CreateShipmentCommandHandler(
    IShipmentRepository repository,
    IShipmentDomainService domainService)
    : IRequestHandler<CreateShipmentCommand, Result<Guid>>
{
    public async Task<Result<Guid>> Handle(
        CreateShipmentCommand request,
        CancellationToken cancellationToken)
    {
        // 1. Validation
        if (string.IsNullOrWhiteSpace(request.TrackingCode))
            return Result<Guid>.Failure("TRACKING_CODE_REQUIRED", "Tracking code is required.");

        // 2. Domain logic (factory method)
        var shipment = Shipment.Create(
            request.TrackingCode,
            request.SenderName,
            request.SenderPhone,
            // ... other fields
        );

        // 3. Persistence
        await repository.AddAsync(shipment, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);

        // 4. Return
        return Result<Guid>.Success(shipment.Id);
    }
}
```

## 4. Result Pattern

```csharp
// Use Result<T> for all command/query return values
public record struct Result<T>(T? Value, Error? Error)
{
    public bool IsSuccess => Error is null;
    public bool IsFailure => Error is not null;

    public static Result<T> Success(T value) => new(value, null);
    public static Result<T> Failure(string code, string message) =>
        new(default, new Error(code, message));
}

public record Error(string Code, string Message);
```

## 5. Repository Conventions

```csharp
// Domain interface — placed in Domain/Repositories/
public interface IShipmentRepository
{
    Task<Shipment?> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task<Shipment?> GetByTrackingCodeAsync(string code, CancellationToken ct = default);
    Task<IReadOnlyList<Shipment>> GetAllAsync(CancellationToken ct = default);
    Task AddAsync(Shipment shipment, CancellationToken ct = default);
    void Update(Shipment shipment);
    void Remove(Shipment shipment);
    Task<int> SaveChangesAsync(CancellationToken ct = default);
}

// Infrastructure implementation — placed in Infrastructure/Repositories/
public class ShipmentRepository(AppDbContext dbContext)
    : IShipmentRepository
{
    private readonly AppDbContext _dbContext = dbContext;

    public async Task<Shipment?> GetByIdAsync(Guid id, CancellationToken ct = default) =>
        await _dbContext.Shipments
            .Include(s => s.Events)
            .FirstOrDefaultAsync(s => s.Id == id, ct);

    // ...
}
```

## 6. Database Conventions

- **Provider**: EF Core + MSSQL (via `Microsoft.EntityFrameworkCore.SqlServer`)
- **Migrations**: `dotnet ef migrations add <Name> --project src/Shared/Shared.Infrastructure/Shared.Infrastructure.csproj`
- **Soft delete**: Use global filter on `BaseEntity` — check `IsDeleted` or `CreatedBy`
- **Auditing**: `CreatedAt`/`UpdatedAt` are set by `BaseEntity` — use `SetUpdated()` on mutations
- **Concurrency**: Use `[Timestamp]` rowversion on entities with high concurrency risk
- **No navigation property cycles**: Use `[ForeignKey("ColumnName")]` to break cycles
- **Owned types**: Use for Value Objects (e.g., `Address`)

## 7. API Endpoint Conventions

```csharp
// Controller style (recommended)
[ApiController]
[Route("api/v1/[controller]")]
public class ShipmentsControllerV1 : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll(
        [FromQuery] int page,
        [FromQuery] int limit,
        IMediator mediator,
        CancellationToken ct)
    {
        var result = await mediator.Send(new GetShipmentsQuery(page, limit), ct);
        return result.Match(Ok, BadRequest);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(
        Guid id,
        IMediator mediator,
        CancellationToken ct)
    {
        var result = await mediator.Send(new GetShipmentByIdQuery(id), ct);
        return result.Match(Ok, NotFound);
    }

    [HttpPut("{id:guid}/status")]
    public async Task<IActionResult> UpdateStatus(
        Guid id,
        [FromBody] UpdateShipmentStatusRequest request,
        IMediator mediator,
        CancellationToken ct)
    {
        var result = await mediator.Send(
            new UpdateShipmentStatusCommand(id, request.Status, request.Note), ct);
        return result.Match(_ => NoContent(), BadRequest);
    }
}
```

## 8. Domain Event Handler Conventions

```csharp
// Domain event handler — placed in Application/EventHandlers/
// Implements INotificationHandler<T> from MediatR
// File: Shipments/Application/EventHandlers/ShipmentCreatedEventHandler.cs
public class ShipmentCreatedEventHandler(
    ISignalRPublisher signalRPublisher)
    : INotificationHandler<ShipmentCreatedEvent>
{
    public async Task Handle(
        ShipmentCreatedEvent notification,
        CancellationToken cancellationToken)
    {
        await signalRPublisher.PublishAsync(
            "ShipmentCreated",
            new { notification.ShipmentId, notification.TrackingCode },
            cancellationToken);
    }
}
```

> **Important**: Domain events are defined in `Domain/Events/`. Event handlers that react to those events live in `Application/EventHandlers/`.

## 9. Auth Conventions

```csharp
// Login endpoints require X-User-Role header (UPPERCASE)
// RoleHeaderMiddleware validates and sets HttpContext.Items["UserRole"]

// Roles (Identity.Domain/Entities/Role.cs)
public static class Roles
{
    public const string SUPER_ADMIN = "SUPER_ADMIN";
    public const string ADMIN = "ADMIN";
    public const string WAREHOUSE = "WAREHOUSE";
    public const string DELIVERY = "DELIVERY";
    public const string USER = "USER";
    public const string MANAGER = "MANAGER";
}

// JWT is generated via IJwtService + JwtService
// All subsequent requests use: Authorization: Bearer <token>
```

## 10. Checklist for New Feature Development

```
□ Read docs/rules/PROJECT_STRUCTURE.md
□ Read docs/rules/PROJECT_CONVENTIONS.md
□ Read docs/specs/DOMAIN_SPECS.md
□ Identify affected module(s)
□ Create Domain entity in {Module}.Domain/Entities/ (extend BaseEntity)
□ Add domain events in {Module}.Domain/Events/ (record/class implementing IDomainEvent)
□ Create repository interface in {Module}.Domain/Repositories/
□ Create Commands in {Module}.Application/Commands/
□ Create Queries in {Module}.Application/Queries/
□ Create DTOs in {Module}.Application/DTOs/ (requests/responses)
□ Add EF Core configuration in {Module}.Infrastructure/Persistence/
□ Implement repository in {Module}.Infrastructure/Repositories/
□ Register DI in WmsBackend.API/Composition/ or extension method
□ Add EventHandlers in {Module}.Application/EventHandlers/ (INotificationHandler)
□ Add API endpoint in WmsBackend.API/Controllers/
□ Add X-User-Role requirement in RoleHeaderMiddleware if needed
□ Add unit tests in src/tests/{Module}.UnitTests/
□ Add integration tests in src/tests/{Module}.IntegrationTests/
□ Run: dotnet build && dotnet test
□ Run: dotnet ef migrations add <MigrationName> ...
```
