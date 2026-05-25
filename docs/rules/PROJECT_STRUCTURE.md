# WMS Backend — Project Structure

## 1. Project Overview

| Item | Detail |
|------|--------|
| **Framework** | .NET 10 + ASP.NET Core Minimal API |
| **Architecture** | Modular Monolith (not microservices) |
| **Modules** | Shipments, Identity, PostOffice, Product, Notifications, Alerts, Media, Reporting, ReceiverAddress, SignalRCustom, Tracking, ProductType |
| **Database** | EF Core + MSSQL |
| **ORM Pattern** | Code-first migrations |
| **CQRS** | MediatR (`IRequest`, `IRequestHandler`) |
| **Domain Events** | `IDomainEvent` + `DomainEventDispatcher` (dispatched post-SaveChanges) |
| **Auth** | JWT bearer + `X-User-Role` header (UPPERCASE) for login |
| **Real-time** | SignalR hubs + `SignalRPublisher` |
| **Test** | xUnit + FluentAssertions |

## 2. Directory Layout

```
wmsbackend/
├── src/
│   ├── API/
│   │   └── WmsBackend.API/
│   │       ├── Program.cs
│   │       ├── assets/
│   │       ├── Behaviors/           # Pipeline behaviors (validation, logging)
│   │       ├── Composition/         # Dependency composition root (DI registration)
│   │       ├── Controllers/         # API controllers
│   │       │   └── V1/            # API v1 controllers
│   │       ├── DTOs/              # API-level DTOs
│   │       ├── Extensions/          # Extension methods
│   │       └── Middlewares/
│   │           └── RoleHeaderMiddleware.cs  # X-User-Role header enforcement
│   ├── Modules/                    # Business modules
│   │   ├── Shipments/
│   │   │   ├── Shipments.Domain/
│   │   │   │   ├── DTOs/          # Domain-level DTOs
│   │   │   │   ├── Entities/      # Entity classes (Shipment, ShipmentEvent, etc.)
│   │   │   │   ├── Events/        # Domain event definitions (records/classes)
│   │   │   │   ├── Repositories/  # Repository interfaces (IShipmentRepository)
│   │   │   │   └── ValueObjects/
│   │   │   ├── Shipments.Application/
│   │   │   │   ├── Commands/      # CQRS Commands (CreateShipmentCommand, etc.)
│   │   │   │   ├── Contracts/     # Application contracts
│   │   │   │   ├── DTOs/          # Application DTOs (requests/responses)
│   │   │   │   ├── EventHandlers/ # Notification handlers (INotificationHandler)
│   │   │   │   ├── Interfaces/    # Application service interfaces
│   │   │   │   ├── Queries/       # CQRS Queries
│   │   │   │   └── Services/     # Application services
│   │   │   └── Shipments.Infrastructure/
│   │   │       ├── Persistence/   # EF Core EntityTypeConfigs
│   │   │       ├── Repositories/ # Repository implementations
│   │   │       ├── Services/     # External services
│   │   │       └── Settings/
│   │   ├── Identity/
│   │   │   ├── Identity.Domain/
│   │   │   │   └── Entities/     # User, Role, UserSession
│   │   │   ├── Identity.Application/
│   │   │   │   ├── Commands/Login/ # LoginByEmail, LoginByPhone, LoginByCustomerCode
│   │   │   │   └── Interfaces/   # IJwtService
│   │   │   └── Identity.Infrastructure/
│   │   │       └── Services/     # JwtService implementation
│   │   ├── PostOffice/           # (cung cau truc 3 tang)
│   │   ├── Product/
│   │   ├── Notifications/
│   │   ├── Alerts/
│   │   ├── Media/
│   │   ├── Reporting/
│   │   ├── ReceiverAddress/
│   │   ├── SignalRCustom/
│   │   │   ├── SignalRCustom.Application/
│   │   │   │   └── EventHandlers/ # SignalR push handlers
│   │   │   └── SignalRCustom.Infrastructure/
│   │   │       ├── Hubs/          # SignalRCustomHub
│   │   │       └── Services/      # SignalRPublisher
│   │   ├── Tracking/
│   │   └── ProductType/
│   ├── Shared/
│   │   ├── Shared.Domain/
│   │   │   ├── Common/           # BaseEntity, BaseEntityInterface, SoftDeleteEntity
│   │   │   ├── Event/           # IDomainEvent, DomainEventDispatcher
│   │   │   ├── Interfaces/
│   │   │   └── Utilities/
│   │   └── Shared.Infrastructure/
│   │       ├── Persistence/     # AppDbContext
│   │       ├── Migrations/      # EF Core migrations
│   │       ├── Repositories/
│   │       └── Localization/
│   └── tests/
│       ├── Shipments.UnitTests/
│       └── Shipments.IntegrationTests/
└── wmsbackend.sln
```

## 3. BaseEntity Pattern (Critical)

All entities inherit from `BaseEntity` — do NOT implement `IAggregateRoot`.

**File:** `src/Shared/Shared.Domain/Common/BaseEntity.cs`

```csharp
public abstract class BaseEntity
{
    public Guid Id { get; protected set; } = Guid.NewGuid();
    public DateTime CreatedAt { get; protected set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; protected set; }

    private readonly List<IDomainEvent> _domainEvents = [];
    public IReadOnlyCollection<IDomainEvent> DomainEvents => _domainEvents.AsReadOnly();

    protected void RaiseDomainEvent(IDomainEvent domainEvent) =>
        _domainEvents.Add(domainEvent);

    public void ClearDomainEvents() => _domainEvents.Clear();

    protected void SetUpdated() => UpdatedAt = DateTime.UtcNow;
}
```

## 4. Domain Event Flow

```
Entity.RaiseDomainEvent(new ShipmentCreatedEvent(...))
    → DbContext.SaveChanges()
    → DomainEventDispatcher.Dispatch() (in Shared.Domain/Event/)
    → INotificationHandler<ShipmentCreatedEvent>.Handle() (in Module/Application/EventHandlers/)
    → SignalRPublisher.Publish(...) / Email / etc.
```

- **Domain event definitions**: `src/Modules/{Module}/Domain/Events/` (record/class implementing `IDomainEvent`)
- **Event dispatcher**: `src/Shared/Shared.Domain/Event/DomainEventDispatcher.cs`
- **Event handlers**: `src/Modules/{Module}/Application/EventHandlers/` (implement `INotificationHandler<T>`)

## 5. CQRS Flow

```
API Endpoint (Controller / Minimal API)
    → MediatR.Send(new CreateShipmentCommand(...))
    → IRequestHandler<CreateShipmentCommand, Result<Guid>>.Handle()
    → Domain logic (Entity factory methods)
    → IShipmentRepository.AddAsync(shipment)
    → EF Core → MSSQL
```

## 6. Authentication Flow

```
Login Endpoint (POST /api/v1/auth/login-by-phone)
    ← Headers: X-User-Role: DELIVERY (UPPERCASE)
    → RoleHeaderMiddleware validates role
    → LoginByPhoneCommandHandler reads role from HttpContext.Items
    → IJwtService.GenerateAccessToken(user, role) → JWT string
    → UserSession stored with hashed refresh token
    → Returns { accessToken, refreshToken, expiresAt }

All Other Endpoints
    ← Authorization: Bearer <jwt_token>
    → JWT validated by ASP.NET Core auth middleware
```

## 7. Dependency Rules

```
Domain:        NO external dependencies
Application:   References Domain only
Infrastructure: References Domain + Application + EF Core + External packages
API:           References Application (via MediatR) + Infrastructure
```

## 8. Naming Conventions

| Concept | Naming | Example |
|---------|--------|---------|
| Module folder | PascalCase, **plural** | `Shipments/`, `Identity/` |
| .csproj project | PascalCase, **plural** | `Shipments.Domain.csproj` |
| Entity class | PascalCase, **singular** | `Shipment`, `User` |
| Domain event | PascalCase, noun phrase + Event | `ShipmentCreatedEvent` |
| Command | PascalCase, verb + Entity + Command | `CreateShipmentCommand` |
| Query | PascalCase, Entity + By + Criteria + Query | `GetShipmentByIdQuery` |
| Event handler | PascalCase + EventHandler | `ShipmentCreatedEventHandler` |
| Repository interface | I + PascalCase + Repository | `IShipmentRepository` |
| Application interface | I + PascalCase + Service/Handler | `IJwtService` |

## 9. Multi-Platform Context

The backend serves multiple client platforms:

| Platform | Client | Owner |
|----------|--------|-------|
| **Flutter Mobile** | Delivery staff app | This team |
| **Web Platform** | Customer self-service, admin tools | Other team |
| **Internal Tools** | Warehouse, manager, admin dashboards | This team |

When designing APIs, always document which platform(s) consume each endpoint.
