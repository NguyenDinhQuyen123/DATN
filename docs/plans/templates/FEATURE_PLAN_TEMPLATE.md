# Feature Plan: [Feature Name]

> **Sprint**: [Sprint ID]
> **Created**: [YYYY-MM-DD]
> **Status**: Planning | In Progress | Done | Blocked

## 1. User Story

**As a** [role],
**I want** [action],
**so that** [benefit].

## 2. Business Requirements

> Reference: `docs/specs/DOMAIN_SPECS.md` — Section X.X

- Requirement 1
- Requirement 2
- Requirement 3

## 3. Acceptance Criteria

- [ ] AC-1: [Description]
- [ ] AC-2: [Description]
- [ ] AC-3: [Description]

## 4. Technical Design

### 4.1 Affected Modules

| Module | Impact |
|--------|--------|
| `Modules/Shipments/` | Modified |

### 4.2 New Files

Follow structure from `docs/rules/PROJECT_STRUCTURE.md`:

```
src/Modules/{Module}/
├── {Module}.Domain/
│   ├── Entities/                    # (extend existing)
│   ├── Events/                     # Add new domain event definitions
│   ├── Repositories/               # Add new repository interfaces
│   └── DTOs/                       # Domain DTOs
├── {Module}.Application/
│   ├── Commands/                   # Add new commands
│   ├── Queries/                    # Add new queries
│   ├── DTOs/                       # Application DTOs (requests/responses)
│   ├── EventHandlers/              # Add new event handlers
│   ├── Interfaces/                 # Add new application interfaces
│   └── Services/                   # Add new application services
└── {Module}.Infrastructure/
    ├── Repositories/               # Implement new repositories
    ├── Persistence/                # EF Core configs
    └── Services/                   # Infrastructure services
```

### 4.3 API Endpoints

| Method | Endpoint | Description | Auth | Platform |
|--------|----------|-------------|------|----------|
| PUT | `/api/v1/shipments/{id}/status` | Update status | JWT (DELIVERY) | Mobile |

### 4.4 Domain Model Changes

```csharp
// src/Modules/Shipments/Shipments.Domain/Entities/Shipment.cs
public class Shipment : BaseEntity
{
    // Add new field
    private string? _newField;
    public string? NewField => _newField;

    // Add new method
    public void NewMethod() { ... }
}
```

### 4.5 CQRS Changes

```
Commands: CreateXxxCommand, UpdateXxxCommand (in Application/Commands/)
Queries: GetXxxByIdQuery, GetXxxListQuery (in Application/Queries/)
Events: XxxCreatedEvent, XxxUpdatedEvent (in Domain/Events/ — definitions)
Event Handlers: XxxCreatedEventHandler (in Application/EventHandlers/ — INotificationHandler)
```

### 4.6 Auth Changes

- [ ] New endpoint requires JWT? Document auth requirements
- [ ] Login endpoint? Ensure `X-User-Role` header requirement
- [ ] New role permission? Document here

## 5. Dependencies & Risks

| Item | Mitigation |
|------|-----------|
| API contract with mobile | Sync with wmsflutter team first |
| Database migration | Run `dotnet ef migrations add ...` |

## 6. Estimation

| Task | Hours |
|------|-------|
| Domain layer | |
| Application layer (CQRS) | |
| Infrastructure layer | |
| API endpoint | |
| Unit tests | |
| **Total** | |

## 7. Progress Log

| Date | Status | Notes |
|------|--------|-------|
| YYYY-MM-DD | Planning | Initial plan |
