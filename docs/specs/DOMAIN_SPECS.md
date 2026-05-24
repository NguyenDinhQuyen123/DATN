# WMS Backend — Domain Specifications

> **Document purpose**: Authoritative reference for AI agents and contributors working on the WMS backend.
> Maps every entity, domain event, API endpoint, SignalR event, business rule, and workflow defined in the codebase.
> **Reading order**: Read this document before any feature development or bug fix on the backend.

---

## Table of Contents

1. [Domain Glossary](#1-domain-glossary)
2. [Core Entities](#2-core-entities)
3. [Shipment Status Lifecycle](#3-shipment-status-lifecycle)
4. [User Roles & Permissions](#4-user-roles--permissions)
5. [Authentication Model](#5-authentication-model)
6. [Key Business Rules](#6-key-business-rules)
7. [Domain Events](#7-domain-events)
8. [SignalR Realtime Architecture](#8-signalr-realtime-architecture)
9. [Notifications Architecture](#9-notifications-architecture)
10. [Alerts & Overdue Management](#10-alerts--overdue-management)
11. [COD Settlement Workflow](#11-cod-settlement-workflow)
12. [Excel Export Specification](#12-excel-export-specification)
13. [Service & Cargo Type Taxonomy](#13-service--cargo-type-taxonomy)
14. [Use Cases](#14-use-cases)
15. [API Endpoint Patterns](#15-api-endpoint-patterns)
16. [Multi-Platform Context](#16-multi-platform-context)
17. [SLA Configuration (Overdue Thresholds)](#17-sla-configuration-overdue-thresholds)
18. [Warehouse & PostOffice Management](#18-warehouse--postoffice-management)
19. [User Management (Admin)](#19-user-management-admin)
20. [Media & Attachments](#20-media--attachments)

---

## 1. Domain Glossary

| Term (EN) | Term (VI) | Definition |
|-----------|-----------|------------|
| Shipment | Van don | A waybill + physical package tracked from sender to recipient |
| Tracking Code | Ma van don | Unique identifier for a shipment (auto-generated, human-readable) |
| Tracking Log | Lich su trang thai | Chronological record of all status changes for a shipment |
| COD | Thu ho | Cash On Delivery — amount collected from recipient on behalf of sender |
| COD Settlement | Dong so thu ho | Periodic reconciliation of COD amounts collected vs. expected |
| Sender | Nguoi gui | Person/business sending the package |
| Recipient | Nguoi nhan | Person receiving the package |
| Delivery Staff | Nhan vien giao hang | Field employee who picks up and delivers packages (role: `DELIVERY`) |
| Warehouse Staff | Nhan vien kho | Employee creating shipments and managing warehouse ops (role: `WAREHOUSE`) |
| User/Customer | Khach hang | End user with account on the platform (role: `USER`) |
| Dispatch | Phan cong | Assignment of shipments to a delivery staff member |
| Return | Hoan hang | Package returned to sender after failed delivery |
| Overdue | Qua han | Shipment exceeding the expected delivery timeframe (defined per SLA config) |
| Store Shipment Code | Ma don cua hang | Optional external reference code (shop order ID) |
| Ownership | Quyen so huu | A shipment's `CreatedByUserId` determines who has full control over it |
| PostOffice | Buu cuc | Physical distribution point / depot for sorting and routing shipments |
| Product | San pham | Catalog item used when creating shipments (sender's product catalog) |
| ReceiverAddress | Dia chi nguoi nhan | Saved recipient addressbook per user |
| Alert | Canh bao | System-generated warning for anomalous shipment conditions |
| SignalR Hub | Hub realtime | WebSocket endpoint for pushing real-time updates to connected clients |
| FCM | Firebase Cloud Messaging | Push notification channel for mobile app |
| Media | Tep dinh kem | File attachments (photos, signatures, proof of delivery) |
| Service Type | Loai dich vu | Shipping speed tier: EXPRESS, FAST, STANDARD, SUPER |
| Product Type | Loai hang hoa | Package category: GOODS, DOCUMENT, FRESH |

---

## 2. Core Entities

### 2.1 Shipment Entity

**File:** `src/Modules/Shipments/Shipments.Domain/Entities/Shipment.cs`

```csharp
public class Shipment : BaseEntity
{
    // Identity
    public string TrackingCode { get; private set; } = default!;
    public string? StoreShipmentCode { get; private set; }

    // Sender
    public string SenderName { get; private set; } = default!;
    public string SenderPhone { get; private set; } = default!;
    public string SenderAddress { get; private set; } = default!;
    public string? SenderRegionProvince { get; private set; }
    public string? SenderRegionWard { get; private set; }
    public decimal? SenderLatitude { get; private set; }
    public decimal? SenderLongitude { get; private set; }
    public string? SenderCode { get; private set; }

    // Receiver
    public string ReceiverName { get; private set; } = default!;
    public string ReceiverPhone { get; private set; } = default!;
    public string ReceiverAddress { get; private set; } = default!;
    public string? ReceiverRegionProvince { get; private set; }
    public string? ReceiverRegionWard { get; private set; }
    public decimal? ReceiverLatitude { get; private set; }
    public decimal? ReceiverLongitude { get; private set; }
    public string? ReceiverCode { get; private set; }
    public bool IsPaymentSender { get; private set; }
    public bool IsPaymentReceiver { get; private set; }
    public string Receiver => $"{ReceiverName} - {ReceiverPhone}"; // Computed

    // Package
    public string ProductName { get; private set; } = default!;
    public string? ProductImageUrl { get; private set; }
    public int PackageCount { get; private set; }
    public string ProductType { get; private set; } = default!;
    public decimal WeightKg { get; private set; }
    public decimal? LengthCm { get; private set; }
    public decimal? WidthCm { get; private set; }
    public decimal? HeightCm { get; private set; }
    public bool PartialDelivery { get; private set; }
    public string? Notes { get; private set; }
    /// (Length * Width * Height) / 6000
    public decimal? DimensionalWeight => ...;

    // Shipping / Financial
    public decimal ShippingFee { get; private set; }
    public string ServiceType { get; private set; } = default!;
    public decimal? DeclaredValue { get; private set; }
    public decimal DeclaredValuePercentage { get; private set; } = 0.01m; // 1% default
    public decimal? DeclaredValueFee { get; private set; }

    // Status & Assignment
    public string Status { get; private set; } = ShipmentStatus.Created;
    public int FailedAttempts { get; private set; }
    public Guid? AssignedToUserId { get; private set; }
    public User? AssignedToUser { get; private set; }
    public DateTime? DeliveryDeadline { get; private set; }
    public DateTime? DeliveredAt { get; private set; }
    public string? SignedBy { get; private set; }
    public DateTime? SignedAt { get; private set; }

    // Ownership
    public Guid CreatedByUserId { get; private set; }
    public User CreatedByUser { get; private set; } = default!;

    // Soft delete
    public bool IsDeleted { get; private set; }

    // Navigation
    public ICollection<TrackingLog> TrackingLogs { get; private set; } = new List<TrackingLog>();

    // Domain methods:
    //   Shipment.Create(CreateShipmentInput) — factory with full validation
    //   Shipment.ChangeStatus(newStatus, updatedBy, note, location) — transitions with events
    //   Shipment.AssignTo(deliveryStaffId, assignedBy) — assigns delivery staff
    //   Shipment.Unassign(unassignedBy) — unassigns delivery staff
    //   Shipment.RecordSignature(signedByName, deliveryStaffId) — delivery + signature
    //   Shipment.IsOverdue() — true if past DeliveryDeadline and not terminal
    //   Shipment.UpdateRegions(...) — update province/ward for both parties
}
```

> **Important**: `CreatedByUserId` tracks the creator. A USER owns shipments they create. A WAREHOUSE can create shipments for non-registered customers (no User reference required). Ownership search = filter by `CreatedByUserId` OR `SenderPhone`.

### 2.2 TrackingLog Entity

**File:** `src/Modules/Shipments/Shipments.Domain/Entities/TrackingLog.cs`

```csharp
public class TrackingLog : BaseEntity
{
    public Guid ShipmentFkId { get; private set; }
    public string? FromStatusCode { get; private set; }   // null for initial creation
    public string ToStatusCode { get; private set; } = null!;
    public string? Note { get; private set; }             // Failure reason, delivery note, etc.
    public string? Location { get; private set; }          // GPS location description
    public Guid UpdatedBy { get; private set; }
    public Guid? PostOfficeId { get; private set; }       // Hub where this event occurred
    public double? Lat { get; private set; }
    public double? Lng { get; private set; }
}
```

### 2.3 User Entity

**File:** `src/Modules/Identity/Identity.Domain/Entities/User.cs`

```csharp
public class User : BaseEntity
{
    // Basic Information
    public string FullName { get; protected set; } = default!;
    public string Phone { get; protected set; } = default!;
    public string? Email { get; protected set; }
    public string PasswordHash { get; protected set; } = default!;
    public bool IsActive { get; protected set; } = true;
    public bool IsDeleted { get; protected set; } = false;

    // Multi-role support: user can have multiple roles simultaneously
    public ICollection<UserRole> UserRoles { get; protected set; } = new List<UserRole>();

    // Firebase / Push
    public string? FirebaseUid { get; protected set; }
    public string? FCMToken { get; protected set; }

    // Preferences
    public string PreferredLanguage { get; protected set; } = "vi";  // "vi" or "en"

    // Organization (for DELIVERY role)
    public Guid? ReportsToUserId { get; protected set; }
    public Guid? PostOfficeId { get; protected set; }  // Assigned distribution point

    // Delivery staff fields
    public string? VehicleType { get; protected set; }
    public string? VehicleLicensePlate { get; protected set; }
    public string? DeliveryZone { get; protected set; }
    public bool? IsDrivingLicenseValid { get; protected set; }
    public DateTime? LicenseExpiryDate { get; protected set; }
    public int? CompletedDeliveries { get; protected set; }
    public decimal? AverageRating { get; protected set; }

    // Customer fields
    public string? CustomerCode { get; protected set; }   // Unique shop code (business customers)
    public string? CustomerType { get; protected set; }  // "BUSINESS" or "INDIVIDUAL"
    public string? Address { get; protected set; }
    public string? StoreName { get; protected set; }
    public string? TaxId { get; protected set; }
    public string? BusinessLicense { get; protected set; }
    public DateTime? BusinessRegistrationDate { get; protected set; }
    public string? ContactPerson { get; protected set; }
    public string? ContactPersonPhone { get; protected set; }
    public string? CitizenId { get; protected set; }
    public DateTime? DateOfBirth { get; protected set; }
    public string? Nationality { get; protected set; }
    public string? CustomerRegionProvince { get; protected set; }
    public string? CustomerRegionWard { get; protected set; }

    // Location
    public double? Lat { get; protected set; }
    public double? Lng { get; protected set; }

    // Methods
    public bool IsDeliveryStaff()  // True if any role is DELIVERY
    public bool IsCustomer()       // True if CustomerCode is set
    public bool IsBusinessCustomer() // CustomerType == "BUSINESS"
    public void AssignDeliveryInfo(...)    // Set vehicle, zone, license
    public void AssignCustomerInfo(...)    // Set business profile
    public void SetLocation(lat, lng)      // Update GPS
    public void SetFCMToken(token)         // Update push token
    public void AddRole(roleId)            // Add a role
    public void ReplaceRoles(roleIds)       // Replace all roles
    public void SoftDelete()               // Soft delete
}
```

> **Important**: Users support **multi-role** via the `UserRoles` collection. A single user account can be both a customer (`USER`) and a delivery staff (`DELIVERY`). The `X-User-Role` header at login selects which role to assume for that session.

### 2.4 UserSession Entity

**File:** `src/Modules/Identity/Identity.Infrastructure/Persistence/UserSessionConfiguration.cs`

- `Id`, `UserId`, `RefreshTokenHash`, `Role`, `CreatedAt`, `ExpiresAt`, `IsRevoked`

### 2.5 PostOffice Entity

**File:** `src/Modules/PostOffice/PostOffice.Domain/Entities/PostOffice.cs`

```csharp
public class PostOffice : BaseEntity
{
    public string Name { get; private set; } = default!;
    public string Code { get; private set; } = default!;   // Unique code (e.g., "HCM-001")
    public string? Description { get; private set; }
    public bool IsActive { get; private set; } = true;
    public bool IsDeleted { get; private set; }
    public string? Province { get; private set; }
    public string? Address { get; private set; }
    public string? Phone { get; private set; }
    public decimal? Latitude { get; private set; }
    public decimal? Longitude { get; private set; }
    public ICollection<PostOfficeHours> PostOfficeHours { get; private set; } = new List<PostOfficeHours>();
}
```

### 2.6 PostOfficeHours Entity

**File:** `src/Modules/PostOffice/PostOffice.Domain/Entities/PostOfficeHours.cs`

```csharp
public class PostOfficeHours : BaseEntity
{
    public Guid PostOfficeId { get; private set; }
    public PostOffice PostOffice { get; private set; } = default!;
    public byte DayOfWeek { get; private set; }  // 1 = Monday, 2 = Tuesday, ..., 7 = Sunday
    public TimeOnly OpenTime { get; private set; }
    public TimeOnly CloseTime { get; private set; }
}

public static class PostOfficeHoursDays
{
    public const byte Monday = 1;
    public const byte Tuesday = 2;
    public const byte Wednesday = 3;
    public const byte Thursday = 4;
    public const byte Friday = 5;
    public const byte Saturday = 6;
    public const byte Sunday = 7;
}
```

### 2.7 Notification Entity

**File:** `src/Modules/Notifications/Notifications.Domain/Entities/Notification.cs`

```csharp
public class Notification : BaseEntity
{
    public Guid UserId { get; private set; }
    public string TitleVi { get; private set; } = default!;
    public string MessageVi { get; private set; } = default!;
    public string TitleEn { get; private set; } = default!;
    public string MessageEn { get; private set; } = default!;
    public string? DescriptionVi { get; private set; }
    public string? DescriptionEn { get; private set; }
    public NotificationType Type { get; private set; }
    public NotificationPriority Priority { get; private set; }
    public NotificationStatus Status { get; private set; }
    public string? EntityId { get; private set; }      // ShipmentId, AlertId, etc.
    public string? EntityType { get; private set; }     // "Shipment", "Alert", etc.
    public string? Options { get; private set; }       // JSON for additional metadata
    public List<NotificationDelivery> Deliveries { get; private set; } = new();
    public DateTime? ReadAt { get; private set; }
    public DateTime? ExpiresAt { get; private set; }
    public bool IsDeleted { get; private set; }
    public DateTime? DeletedAt { get; private set; }
}

public class NotificationDelivery
{
    public Guid Id { get; set; }
    public Guid NotificationId { get; set; }
    public DeliveryChannel Channel { get; set; }       // SignalR, FCM, Email, SMS, InApp
    public string? RecipientAddress { get; set; }      // FCM token, email, phone number
    public bool IsDelivered { get; set; }
    public DateTime? DeliveredAt { get; set; }
    public string? ErrorMessage { get; set; }
    public int RetryCount { get; set; }
    public DateTime? NextRetryAt { get; set; }
}
```

### 2.8 AlertLog Entity

**File:** `src/Modules/Alerts/Alerts.Domain/Entities/AlertLog.cs`

```csharp
public class AlertLog : BaseEntity
{
    public Guid ShipmentId { get; private set; }
    public AlertType Type { get; private set; }        // OverdueDelivery, MultipleFailedDeliveries
    public string Message { get; private set; } = default!;
    public bool IsResolved { get; private set; }
    public Guid? ResolvedBy { get; private set; }
    public DateTime? ResolvedAt { get; private set; }
}
```

### 2.9 Product Entity

**File:** `src/Modules/Product/Product.Domain/Entities/Product.cs`

```csharp
public class Product : BaseEntity
{
    public string ProductCode { get; private set; } = default!;
    public string ProductName { get; private set; } = default!;
    public decimal WeightKg { get; private set; }
    public string ProductTypeCode { get; private set; } = default!;
    public string ProductStatus { get; private set; }
    public int OrderCount { get; private set; }
    public string? CreatedBy { get; private set; }
    public string? CreatedByName { get; private set; }
    public Guid UserId { get; private set; }
    public bool IsDeleted { get; private set; }
}
```

### 2.10 ReceiverAddress Entity

**File:** `src/Modules/ReceiverAddress/ReceiverAddress.Domain/Entities/ReceiverAddress.cs`

```csharp
public class ReceiverAddress : BaseEntity
{
    public Guid UserId { get; private set; }
    public string? CustomerCode { get; private set; }
    public string? StoreName { get; private set; }
    public string Name { get; private set; } = default!;     // Address label (e.g., "Nhà riêng")
    public string Contacts { get; private set; } = default!; // Phone numbers (comma-separated)
    public string? Company { get; private set; }
    public string? Country { get; private set; }
    public string RegionProvince { get; private set; } = default!;
    public string RegionWard { get; private set; } = default!;
    public string Area { get; private set; } = default!;
    public string Address { get; private set; } = default!;
    public string OriginalAddress { get; private set; } = default!;
    public bool? DefaultAddress { get; private set; }
    public string? Notes { get; private set; }
    public string RegionProvinceCode { get; private set; } = default!;
    public string RegionWardCode { get; private set; } = default!;
    public string AreaCode { get; private set; } = default!;
    public bool IsDeleted { get; private set; }
}
```

### 2.11 Media Entity

**File:** `src/Modules/Media/Media.Domain/Entities/Media.cs`

Represents file attachments (delivery proof photos, signatures, etc.).

### 2.12 Role Constants

**File:** `src/Modules/Identity/Identity.Domain/Entities/Role.cs`

```csharp
public static class Roles
{
    public const string SUPER_ADMIN = "SUPER_ADMIN";
    public const string ADMIN = "ADMIN";
    public const string WAREHOUSE = "WAREHOUSE";
    public const string DELIVERY = "DELIVERY";
    public const string USER = "USER";
    public const string MANAGER = "MANAGER";
}
```

---

## 3. Shipment Status Lifecycle

### 3.1 State Diagram

```mermaid
stateDiagram-v2
    [*] --> Created : Warehouse/User creates shipment
    Created --> Received : Delivery confirms pickup
    Received --> InTransit : Package starts transit
    InTransit --> OutForDelivery : Staff begins route
    OutForDelivery --> Delivered : Recipient receives
    OutForDelivery --> FailedDelivery : Delivery attempt fails
    FailedDelivery --> OutForDelivery : Retry delivery
    FailedDelivery --> Returned : Return initiated
    Returned --> [*] : Package returned
    Delivered --> [*] : Completed
```

### 3.2 Status Constants

**File:** `src/Modules/Shipments/Shipments.Domain/Entities/ShipmentStatus.cs`

```csharp
public static class ShipmentStatus
{
    public static readonly string Created = "CREATED";         // Da tao don
    public static readonly string Received = "RECEIVED";       // Da nhan hang
    public static readonly string InTransit = "IN_TRANSIT";     // Dang van chuyen
    public static readonly string OutForDelivery = "OUT_FOR_DELIVERY";  // Dang giao hang
    public static readonly string Delivered = "DELIVERED";     // Da giao thanh cong
    public static readonly string FailedDelivery = "FAILED_DELIVERY";   // Giao that bai
    public static readonly string Returned = "RETURNED";       // Hoan hang

    public static readonly string[] AllStatuses = {
        Created, Received, InTransit, OutForDelivery,
        Delivered, FailedDelivery, Returned
    };
}
```

### 3.3 Valid Transitions

**File:** `src/Modules/Shipments/Shipments.Domain/Entities/ShipmentStatus.cs`

```csharp
public static class ShipmentStatusTransitions
{
    // created → received
    // received → in_transit
    // in_transit → out_for_delivery
    // out_for_delivery → delivered OR failed_delivery
    // failed_delivery → out_for_delivery (retry) OR returned
    // delivered → terminal (no further changes)
    // returned → terminal (no further changes)
}
```

---

## 4. User Roles & Permissions

| Role | VI | Permissions |
|------|----|-------------|
| `SUPER_ADMIN` | Quan tri vien cao cap | Full system access, system configuration, manage all users and settings |
| `ADMIN` | Quan tri vien | System management, user CRUD, manage delivery staff, manage warehouses |
| `WAREHOUSE` | Nhan vien kho | Create/update/search any shipment (independent of ownership), assign shipments to delivery staff, manage incoming shipments |
| `DELIVERY` | Nhan vien giao hang | Update status of **assigned** shipments only, view own assigned shipments, view personal delivery statistics, manage COD collection |
| `USER` | Khach hang | Create shipment (self-service via Web), full ownership of own shipments, search by UserId or SenderPhone, manage COD, view reports & analytics |
| `MANAGER` | Quan ly | View reports, view all statistics, manage delivery staff, assign shipments, view overdue shipments, approve flagged shipments |

---

## 5. Authentication Model

### 5.1 Login Methods

- **Phone**: `POST /api/v1/auth/login-by-phone` — body: `{ phone, password }`
- **Email**: `POST /api/v1/auth/login-by-email` — body: `{ email, password }`
- **CustomerCode**: `POST /api/v1/auth/login-by-customer-code` — body: `{ customerCode, password }`
- **Firebase Token**: `POST /api/v1/auth/login-with-firebase` — body: `{ firebaseToken }`

### 5.2 Role Header

All login endpoints **require** `X-User-Role` header (UPPERCASE, e.g., `DELIVERY`).

- A single user account may have multiple roles (e.g., a staff member who is both `USER` and `DELIVERY`).
- The `X-User-Role` header tells the system which role to assume for this login session.
- `RoleHeaderMiddleware` enforces the presence of this header on login endpoints only.
- Post-login, all requests use `Authorization: Bearer <jwt>`.

### 5.3 JWT Tokens

- **Access token**: Short-lived (15 minutes), contains userId, role, email, exp
- **Refresh token**: Long-lived (7 days), stored hashed in `UserSession` table, supports revocation
- **Token refresh**: `POST /api/v1/auth/refresh-token` with body `{ refreshToken }`

### 5.4 Firebase FCM

- Delivery staff can add FCM tokens: `POST /api/v1/users/fcm-token` with `{ fcmToken }`
- FCM tokens stored on the `User` entity (one-to-many)
- FCM used for push notifications via `FirebaseFcmService`

---

## 6. Key Business Rules

1. **Ownership model**: A shipment's `CreatedByUserId` determines ownership. The creator has full control over that shipment.
2. **Multiple creation paths**: Both `USER` (self-service via Web) and `WAREHOUSE` (via internal tools) can create shipments independently.
3. **No mandatory User reference**: WAREHOUSE can create shipments for non-registered customers (SenderPhone is the lookup key).
4. **Ownership lookup**: To find shipments owned by a customer: filter by `CreatedByUserId` OR `SenderPhone`.
5. **Status transitions**: Enforced via `ShipmentStatusTransitions.IsAllowed(from, to)` — invalid transitions return `Result.Failure`.
6. **Delivery staff scope**: `DELIVERY` role can only update shipments where `Shipment.AssignedToUserId == currentUserId`.
7. **Multi-failure flag**: After **3 failed delivery attempts** (`FailedAttempts >= 3`), the system automatically creates an `AlertLog` of type `MultipleFailedDeliveries` and notifies managers.
8. **Overdue detection**: `Shipment.IsOverdue()` returns `true` when `DeliveryDeadline < DateTime.UtcNow` and status not terminal. System creates `AlertLog` of type `OverdueDelivery`.
9. **Tracking log persistence**: Every status change raises `ShipmentStatusChangedEvent` → persisted as a `TrackingLog` record.
10. **COD recording**: When marking `Delivered`, the delivery staff includes COD amount in the `note` field. Signature is recorded via `SignedBy` and `SignedAt`. COD settlement fields (`CodAmount`, `CodCollectedAmount`, `IsCodSettled`) are planned for the Shipment entity.
11. **Soft delete**: Deleted shipments are filtered in all queries via EF Core global filter.
12. **Dimensional weight**: Computed as `LengthCm * WidthCm * HeightCm / 6000`. Chargeable weight = `MAX(WeightKg, DimensionalWeight)`.
13. **Media attachments**: Delivery proof photos, signatures, failure evidence are stored via the Media module (Cloudinary) and linked via `MediaRelation`.
14. **Delivery deadline**: Set at creation as `DateTime.UtcNow.AddHours(DeliveryDeadlineHours)`, stored in `DeliveryDeadline` field.
15. **Multi-role user**: A single user account can have multiple roles via `UserRoles` collection. Login uses `X-User-Role` header to specify active role.

---

## 7. Domain Events

**File:** `src/Modules/Shipments/Shipments.Domain/Events/ShipmentEvents.cs`

### 7.1 Event Definitions

| Event | Trigger | Data |
|-------|---------|------|
| `ShipmentCreatedEvent` | New shipment created | `ShipmentId, TrackingCode, ReceiverName, ReceiverPhone, InitialStatusCode, CreatedBy, Shipment` |
| `ShipmentStatusChangedEvent` | Any status transition | `ShipmentId, TrackingCode, OldStatusCode, NewStatusCode, NewStatusName, OldStatusName, UpdatedBy, Note, Location, Shipment` |
| `ShipmentDeliveredEvent` | Status → `DELIVERED` | `ShipmentId, TrackingCode, DeliveredAt, DeliveredBy` |
| `ShipmentDeliveryFailedEvent` | Status → `FAILED_DELIVERY` | `ShipmentId, TrackingCode, FailedAttempts, Reason` |
| `ShipmentAssignedEvent` | Assigned to delivery staff | `ShipmentId, TrackingCode, DeliveryStaffId, AssignedBy` |
| `ShipmentUnassignedEvent` | Unassigned from delivery staff | `ShipmentId, TrackingCode, PreviousStaffId, UnassignedBy` |

### 7.2 Event Flow

```
Entity.RaiseDomainEvent(new ShipmentStatusChangedEvent(...))
    → DbContext.SaveChanges()
    → DomainEventDispatcher.Dispatch()
    → INotificationHandler<ShipmentStatusChangedEvent>.Handle()
        → SignalRPublisher.PublishAsync(...)   → SignalR Hub → Mobile/Web clients
        → NotificationService.Create(...)      → Notification entity → FCM/SignalR/InApp
        → AlertService.CheckOverdue(...)      → AlertLog entity if SLA breached
```

### 7.3 Notification Triggers

Each domain event is consumed by event handlers that create `Notification` records:

| Event | Notification Type | Recipients |
|-------|------------------|------------|
| `ShipmentCreatedEvent` | `ShipmentCreated` | Owner (USER), assigned DELIVERY |
| `ShipmentStatusChangedEvent` | `ShipmentStatusUpdated` | Owner (USER), assigned DELIVERY |
| `ShipmentDeliveredEvent` | `ShipmentDelivered` | Owner (USER), WAREHOUSE, MANAGER |
| `ShipmentDeliveryFailedEvent` | `ShipmentDeliveryFailed` | Owner (USER), MANAGER |
| `ShipmentAssignedEvent` | `ShipmentAssigned` | Assigned DELIVERY |
| `ShipmentUnassignedEvent` | `ShipmentUnassigned` | Previously assigned DELIVERY |
| `AlertLog` created | `AlertTriggered`, `OverdueAlert`, `FailedDeliveryAlert` | MANAGER, ADMIN |

---

## 8. SignalR Realtime Architecture

### 8.1 Hub

**File:** `src/Modules/SignalRCustom/SignalRCustom.Infrastructure/Hubs/SignalRCustomHub.cs`

```csharp
[Authorize]
public class SignalRCustomHub : Hub
{
    // On connect: auto-join groups based on JWT claims:
    //   - "wms" (global operational feed)
    //   - "user:{userId}" (personal feed)
    //   - "role:{roleName}" (role-based feed)
    //   - "shipment:{shipmentId}" (per-shipment feed)
}
```

**Hub URL**: `wss://api.astrov3.app/hubs/wms`

**Authentication**: JWT Bearer token passed in SignalR query string (`access_token`) or header.

### 8.2 Client Methods

**File:** `src/Modules/SignalRCustom/SignalRCustom.Infrastructure/Common/SignalRCustomClientMethods.cs`

All server-to-client push uses a single method:

| Method | Payload |
|--------|---------|
| `dispatch` | `SignalREnvelope<T>` containing `EventType`, `Data`, `SentAt`, `CorrelationId` |

### 8.3 Event Names

**File:** `src/Modules/SignalRCustom/SignalRCustom.Infrastructure/Common/SignalREventNames.cs`

| Event Name | Trigger | Payload Type |
|------------|---------|-------------|
| `ShipmentCreated` | New shipment | `ShipmentCreatedPayload` |
| `ShipmentStatusUpdated` | Any status change | `ShipmentStatusUpdatedPayload` |
| `ShipmentDelivered` | Delivery confirmed | `ShipmentDeliveredPayload` |
| `ShipmentDeliveryFailed` | Delivery failed | `ShipmentDeliveryFailedPayload` |
| `ShipmentAssigned` | Assigned to staff | `ShipmentAssignedPayload` |
| `ShipmentUnassigned` | Unassigned | `ShipmentUnassignedPayload` |

### 8.4 SignalR Groups

**File:** `src/Modules/SignalRCustom/SignalRCustom.Infrastructure/Common/SignalRGroups.cs`

| Group | Members | Use Case |
|-------|---------|----------|
| `wms` | All authenticated clients | Global operational announcements |
| `user:{userId}` | Specific user | Personal notifications |
| `role:{roleName}` | Users with that role | Role-based broadcasts |
| `shipment:{shipmentId}` | Clients tracking this shipment | Per-shipment updates |

### 8.5 SignalR Payload Records

**File:** `src/Modules/SignalRCustom/SignalRCustom.Application/Payloads/ShipmentSignalRPayloads.cs`

```csharp
public sealed record ShipmentCreatedPayload(
    Guid ShipmentId, string TrackingCode, string ReceiverName,
    string ReceiverPhone, DateTime CreatedAt);

public sealed record ShipmentAssignedPayload(
    Guid ShipmentId, string TrackingCode, Guid DeliveryStaffId,
    Guid AssignedBy, DateTime AssignedAt);

public sealed record ShipmentStatusUpdatedPayload(
    Guid ShipmentId, string TrackingCode, string NewStatusCode,
    string NewStatusName, Guid UpdatedBy, string? Note,
    string? Location, DateTime Timestamp);

public sealed record ShipmentDeliveredPayload(
    Guid ShipmentId, string TrackingCode, DateTime DeliveredAt, Guid DeliveredBy);

public sealed record ShipmentDeliveryFailedPayload(
    Guid ShipmentId, string TrackingCode, int FailedAttempts,
    string? Reason, DateTime FailedAt);
```

### 8.6 Publisher Interface

**File:** `src/Modules/SignalRCustom/SignalRCustom.Application/Interfaces/ISignalRPublisher.cs`

```csharp
public interface ISignalRPublisher
{
    Task PublishAsync<T>(string eventType, T data,
        SignalRTarget? target = null,
        string? correlationId = null,
        CancellationToken ct = default);
}
```

`SignalRTarget` supports broadcasting to: `All` clients, specific `Users`, or specific `Groups`.

---

## 9. Notifications Architecture

### 9.1 Notification Types

**File:** `src/Modules/Notifications/Notifications.Domain/Enums/NotificationEnums.cs`

```csharp
public enum NotificationType
{
    ShipmentCreated = 1,
    ShipmentStatusUpdated = 2,
    ShipmentDelivered = 3,
    ShipmentDeliveryFailed = 4,
    ShipmentAssigned = 5,
    ShipmentUnassigned = 6,
    AlertTriggered = 7,
    OverdueAlert = 8,
    FailedDeliveryAlert = 9,
    HighValueAlert = 10,
    EmergencyAlert = 11,
    DashboardUpdated = 12,
    SystemNotification = 13,
    LocationUpdated = 14,
    TrackingUpdate = 15
}

public enum NotificationPriority { Low = 1, Normal = 2, High = 3, Urgent = 4 }

public enum NotificationStatus { Unread = 1, Read = 2, Archived = 3 }

public enum DeliveryChannel { SignalR = 1, FCM = 2, Email = 3, SMS = 4, InApp = 5 }
```

### 9.2 Notification Workflow

1. Domain event raised (e.g., `ShipmentStatusChangedEvent`)
2. `INotificationHandler` creates a `Notification` record (persisted to DB)
3. For each `DeliveryChannel`:
   - `SignalR`: Published via `SignalRPublisher` to the user's SignalR group
   - `FCM`: Sent via `FirebaseFcmService` to all stored FCM tokens
   - `InApp`: Persisted; clients poll or receive via SignalR
   - `Email`/`SMS`: Queued via outbox pattern for async delivery
4. `NotificationDelivery` tracks delivery status per channel with retry logic

---

## 10. Alerts & Overdue Management

### 10.1 Alert Types

**File:** `src/Modules/Alerts/Alerts.Domain/Enums/AlertType.cs`

```csharp
public enum AlertType
{
    OverdueDelivery,        // Shipment exceeded ExpectedDeliveryDate
    MultipleFailedDeliveries  // Shipment has 3+ failed delivery attempts
}
```

### 10.2 Alert Generation Rules

| Alert Type | Trigger Condition | Action |
|------------|-----------------|--------|
| `OverdueDelivery` | `ExpectedDeliveryDate < now` AND status not in `{Delivered, Returned}` | Create `AlertLog`, notify MANAGER |
| `MultipleFailedDeliveries` | `FailureCount >= 3` AND status == `FailedDelivery` | Create `AlertLog`, notify MANAGER, flag for review |

### 10.3 Alert Resolution

- `AlertLog.Resolve(resolvedBy)` marks `IsResolved = true`, records `ResolvedBy` and `ResolvedAt`
- MANAGER or ADMIN can resolve alerts via internal tools

### 10.4 Dashboard Alert Integration

- `GET /api/v1/reports/delivery` returns `DashboardSummaryDto` which includes `Overdue` count
- Dashboard alert banners shown for overdue count > 0 and multi-failure count > 0

---

## 11. COD Settlement Workflow

> **Note**: COD-related fields (`CodAmount`, `CodCollectedAmount`, `IsCodSettled`) are **planned** for addition to the `Shipment` entity. Until then, COD data is tracked via the `TrackingLog.Note` field and reconciled externally.

### 11.1 COD Flow (Planned)

```
Shipment Created (with COD declared via DeclaredValue or separate CODAmount field)
    → Assigned to Delivery Staff
    → Delivery Staff confirms delivery: PUT /v1/shipments/{id}/status
        Body: { status: "delivered", note: "COD collected: 50000" }
    → TrackingLog records the COD collection note
    → Delivery Staff marks COD as collected in COD management screen
    → Shipment.IsCodSettled = true (after reconciliation — planned)
```

### 11.2 COD Settlement States (Planned)

| State | Field | Description |
|-------|-------|-------------|
| Pending | `CodAmount > 0, CodCollectedAmount = null` | Awaiting delivery |
| Collected | `CodCollectedAmount = CodAmount` | Delivery confirmed, money in hand |
| Partial | `0 < CodCollectedAmount < CodAmount` | Partially collected |
| Settled | `IsCodSettled = true` | Reconciled with finance |
| Unsettled | `IsCodSettled = false` | Pending reconciliation |

### 11.3 COD API Endpoints (Planned)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/v1/cod` | List COD shipments (filter by date, staff) | `USER`, `MANAGER` |
| `POST` | `/api/v1/cod/reconcile` | Submit daily COD reconciliation | `DELIVERY`, `USER` |
| `GET` | `/api/v1/reports/cod` | COD collection report | `USER`, `MANAGER` |

---

## 12. Excel Export Specification

### 12.1 Planned Report Types

The following report types support Excel export:

| Report | Endpoint | Filters | Columns |
|--------|----------|---------|---------|
| Delivery Performance | `/api/v1/reports/delivery/export` | date range, staff, status | TrackingCode, Sender, Receiver, Status, DeliveredAt, StaffName |
| COD Collection | `/api/v1/reports/cod/export` | date range, staff, settlement status | TrackingCode, CodAmount, CodCollected, Settled, StaffName |
| Shipment List | `/api/v1/shipments/export` | date range, status, createdBy | Full shipment fields |
| Overdue Shipments | `/api/v1/reports/overdue/export` | date range | TrackingCode, ExpectedDate, OverdueDays, AssignedTo |

### 12.2 Export Format

- **Format**: `.xlsx` (OpenXML via `ClosedXML` or `EPPlus`)
- **Implementation**: Report generation in `Reporting` module Application layer
- **Storage**: Streamed directly as HTTP response (`Content-Disposition: attachment`)
- **Async export** (future): Large exports queued as background job, link sent via email

### 12.3 Report DTOs

**File:** `src/Modules/Reporting/Reporting.Application/DTOs/ReportDtos.cs`

```csharp
public record DashboardSummaryDto(
    int TotalShipments,
    int Delivered,
    int InTransit,
    int OutForDelivery,
    int Failed,
    int Returned,
    int Overdue,
    DateTime GeneratedAt);

public record StaffReportDto(
    Guid StaffId,
    string StaffName,
    int Delivered,
    int Failed,
    int Total,
    double DeliveryRate);

public record DailyReportDto(
    DateOnly Date,
    int Created,
    int Delivered,
    int Failed);
```

---

## 13. Service & Cargo Type Taxonomy

### 13.1 Service Types

**File:** `src/Modules/Shipments/Shipments.Domain/Entities/ServiceType.cs`

| Constant | VI | SLA (days) | Description |
|----------|----|------------|-------------|
| `EXPRESS` | Cham soc nhanh | 0.5 | Same-day or next-day delivery |
| `FAST` | Nhanh | 1 | Within 24 hours |
| `STANDARD` | Tieu chuan | 2-3 | Standard delivery |
| `SUPER` | Tieu chuan cao cap | 3-5 | Economy, longer SLA |

### 13.2 Product Types

**File:** `src/Modules/Shipments/Shipments.Domain/Entities/ProductType.cs`

| Constant | VI | Handling Requirements |
|----------|----|----------------------|
| `GOODS` | Hang hoa chung | Standard handling |
| `DOCUMENT` | Tai lieu | Document-only, no weight surcharge |
| `FRESH` | Hang tuoi song | Temperature-sensitive, priority routing |

---

## 14. Use Cases

### 14.1 By Actor

| Actor | Use Cases |
|-------|-----------|
| **USER** (customer) | CreateShipment, UpdateOwnShipment, ViewOwnShipments, CancelPendingShipment, TrackByCode, ManageCOD, ViewReports, ViewAnalytics, ViewDashboard, ManageReceiverAddresses, ManageProducts, SystemConfiguration |
| **WAREHOUSE** | CreateShipment (on behalf), UpdateAnyShipment, SearchShipment, AssignShipment, UnassignShipment, ManageIncomingShipments, ManagePostOffices |
| **DELIVERY** | ConfirmPickup, StartTransit, StartDelivery, ConfirmDelivery, ReportFailedDelivery, RetryDelivery, ReturnShipment, ViewAssignedShipments, ViewPersonalStats, ManageCOD, RecordProofOfDelivery |
| **MANAGER** | ViewReports, ViewOverdueShipments, AssignShipments, UnassignShipments, ViewDeliveryStats, ManageDeliveryStaff, ApproveFlaggedShipments, ResolveAlerts, ExportReports |
| **ADMIN** | ManageUsers, ManageSystemSettings, ManageDeliveryStaff, ManageWarehouses, ManagePostOffices, SystemConfiguration |
| **Public** | TrackShipmentByCode |
| **System** | AlertOverdueShipments, FlagMultiFailureShipments, NotifyOnStatusChange, SyncMediaOutbox |

### 14.2 Delivery Workflow (Mobile App)

```
1. View assigned shipments → filter by today's date
2. Scan barcode OR tap "Confirm Pickup"
   → API: PUT /v1/shipments/{id}/status { status: "received" }
   → ShipmentStatusChangedEvent → SignalR → warehouse sees update
3. Tap "Start Transit"
   → API: PUT /v1/shipments/{id}/status { status: "in_transit" }
4. Tap "Start Delivery"
   → API: PUT /v1/shipments/{id}/status { status: "out_for_delivery" }
5. Reach destination:
   a) Success: Tap "Confirm Delivery"
      → API: PUT /v1/shipments/{id}/status {
           status: "delivered",
           note: "Giao thanh cong. Da thu ho: 50000"
         }
      → Shipment.SignedBy and Shipment.SignedAt recorded
      → SignalR → owner notified
   b) Failure: Tap "Report Failed"
      → Select reason, optional photo
      → API: PUT /v1/shipments/{id}/status {
           status: "failed_delivery",
           note: "Ly do: Recipient unavailable"
         }
      → If FailedAttempts >= 3: AlertLog created, manager notified
```

### 14.3 Warehouse Workflow (Internal Tools)

```
1. Create shipment: POST /v1/shipments
2. Assign to delivery staff: PUT /v1/shipments/{id}/assign { deliveryStaffId }
   → ShipmentAssignedEvent → SignalR → delivery staff receives push
3. View incoming shipments (status: received/in_transit)
4. Search shipments by tracking code, phone, recipient name
5. Update shipment details before pickup
6. Unassign: PUT /v1/shipments/{id}/unassign
```

### 14.4 Manager Workflow (Internal Tools)

```
1. View dashboard: GET /api/v1/reports/delivery
2. View overdue shipments: GET /api/v1/reports/overdue
3. View flagged shipments (3+ failures): GET /api/v1/reports/flagged
4. Approve flagged: PUT /api/v1/shipments/{id}/approve-flag
5. Assign/reassign delivery staff
6. View staff performance: GET /api/v1/reports/delivery-stats
7. Export reports: GET /api/v1/reports/delivery/export
```

---

## 15. API Endpoint Patterns

### 15.1 Shipments

| Method | Endpoint | Description | Auth | Platform |
|--------|----------|-------------|------|----------|
| `GET` | `/api/v1/shipments` | List shipments (paginated, filterable) | JWT | All |
| `GET` | `/api/v1/shipments/{id}` | Get shipment by ID | JWT | All |
| `GET` | `/api/v1/shipments/by-code/{code}` | Track by tracking code | Public | All |
| `GET` | `/api/v1/shipments/my` | Get shipments owned by current user | JWT (`USER`) | Web |
| `GET` | `/api/v1/shipments/assigned` | Get shipments assigned to current delivery staff | JWT (`DELIVERY`) | Mobile |
| `POST` | `/api/v1/shipments` | Create shipment | JWT (`USER`, `WAREHOUSE`) | Web + Internal |
| `PUT` | `/api/v1/shipments/{id}` | Update shipment info | JWT (owner or `WAREHOUSE`) | All |
| `PUT` | `/api/v1/shipments/{id}/status` | Update shipment status | JWT (`DELIVERY` — assigned only) | Mobile |
| `PUT` | `/api/v1/shipments/{id}/assign` | Assign to delivery staff | JWT (`WAREHOUSE`, `MANAGER`) | Internal |
| `PUT` | `/api/v1/shipments/{id}/unassign` | Unassign delivery staff | JWT (`WAREHOUSE`, `MANAGER`) | Internal |
| `GET` | `/api/v1/shipments/{id}/tracking` | Get tracking log | JWT | All |
| `POST` | `/api/v1/shipments/{id}/media` | Attach media (photo/proof) | JWT | Mobile |
| `DELETE` | `/api/v1/shipments/{id}` | Soft delete shipment | JWT (owner or `WAREHOUSE`) | Internal |

### 15.2 Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/v1/auth/login-by-phone` | Login with phone + password | `X-User-Role` header |
| `POST` | `/api/v1/auth/login-by-email` | Login with email + password | `X-User-Role` header |
| `POST` | `/api/v1/auth/login-by-customer-code` | Login with customer code + password | `X-User-Role` header |
| `POST` | `/api/v1/auth/login-with-firebase` | Login with Firebase token | `X-User-Role` header |
| `POST` | `/api/v1/auth/refresh-token` | Refresh access token | Refresh token |
| `POST` | `/api/v1/auth/logout` | Revoke refresh token | JWT |

### 15.3 Users & Identity

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/v1/users` | Create user | JWT (`ADMIN`, `SUPER_ADMIN`) |
| `GET` | `/api/v1/users` | List all users | JWT (`ADMIN`, `MANAGER`) |
| `GET` | `/api/v1/users/{id}` | Get user profile | JWT |
| `PUT` | `/api/v1/users/{id}` | Update user | JWT (self or `ADMIN`) |
| `PUT` | `/api/v1/users/{id}/password` | Change password | JWT |
| `POST` | `/api/v1/users/fcm-token` | Add FCM push token | JWT |
| `PUT` | `/api/v1/users/{id}/location` | Update user GPS location | JWT (`DELIVERY`) |

### 15.4 Reports & Analytics

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/v1/reports/delivery` | Delivery performance report | JWT (`MANAGER`, `ADMIN`) |
| `GET` | `/api/v1/reports/delivery/export` | Export delivery report (Excel) | JWT (`MANAGER`, `ADMIN`) |
| `GET` | `/api/v1/reports/cod` | COD collection report | JWT (`USER`, `MANAGER`) |
| `GET` | `/api/v1/reports/cod/export` | Export COD report (Excel) | JWT (`MANAGER`, `ADMIN`) |
| `GET` | `/api/v1/reports/overdue` | Overdue shipments report | JWT (`MANAGER`, `ADMIN`) |
| `GET` | `/api/v1/reports/overdue/export` | Export overdue report (Excel) | JWT (`MANAGER`, `ADMIN`) |
| `GET` | `/api/v1/reports/flagged` | Flagged (3+ failures) shipments | JWT (`MANAGER`, `ADMIN`) |
| `GET` | `/api/v1/analytics/summary` | Analytics summary | JWT (`USER`, `MANAGER`) |
| `GET` | `/api/v1/statistics/delivery-staff` | Personal delivery stats | JWT (`DELIVERY`) |
| `GET` | `/api/v1/shipments/export` | Export shipment list (Excel) | JWT (`WAREHOUSE`, `MANAGER`, `ADMIN`) |

### 15.5 COD

> **Note**: COD fields on Shipment entity are planned. Until implemented, COD is tracked via TrackingLog notes.

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/v1/cod` | List COD shipments (filter by date, staff) — **planned** | JWT (`DELIVERY`, `USER`, `MANAGER`) |
| `POST` | `/api/v1/cod/reconcile` | Submit daily COD reconciliation — **planned** | JWT (`DELIVERY`, `USER`) |

### 15.6 Notifications

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/v1/notifications` | List notifications | JWT |
| `PUT` | `/api/v1/notifications/{id}/read` | Mark as read | JWT |
| `PUT` | `/api/v1/notifications/read-all` | Mark all as read | JWT |
| `DELETE` | `/api/v1/notifications/{id}` | Delete notification | JWT |

### 15.7 Alerts

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/v1/alerts` | List active alerts | JWT (`MANAGER`, `ADMIN`) |
| `PUT` | `/api/v1/alerts/{id}/resolve` | Resolve an alert | JWT (`MANAGER`, `ADMIN`) |
| `GET` | `/api/v1/alerts/overdue` | List overdue alerts | JWT (`MANAGER`, `ADMIN`) |
| `GET` | `/api/v1/alerts/flagged` | List multi-failure alerts | JWT (`MANAGER`, `ADMIN`) |

### 15.8 PostOffices

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/v1/post-offices` | List all post offices | JWT |
| `GET` | `/api/v1/post-offices/{id}` | Get post office by ID | JWT |
| `POST` | `/api/v1/post-offices` | Create post office | JWT (`ADMIN`) |
| `PUT` | `/api/v1/post-offices/{id}` | Update post office | JWT (`ADMIN`) |
| `DELETE` | `/api/v1/post-offices/{id}` | Soft delete post office | JWT (`ADMIN`) |
| `GET` | `/api/v1/post-offices/nearby` | Get nearby post offices | JWT |

### 15.9 Products

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/v1/products` | List products | JWT (`USER`) |
| `GET` | `/api/v1/products/{id}` | Get product | JWT (`USER`) |
| `POST` | `/api/v1/products` | Create product | JWT (`USER`) |
| `PUT` | `/api/v1/products/{id}` | Update product | JWT (`USER`) |
| `DELETE` | `/api/v1/products/{id}` | Soft delete product | JWT (`USER`) |

### 15.10 ReceiverAddresses

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/api/v1/receiver-addresses` | List saved addresses | JWT (`USER`) |
| `GET` | `/api/v1/receiver-addresses/{id}` | Get address | JWT (`USER`) |
| `POST` | `/api/v1/receiver-addresses` | Create address | JWT (`USER`) |
| `PUT` | `/api/v1/receiver-addresses/{id}` | Update address | JWT (`USER`) |
| `DELETE` | `/api/v1/receiver-addresses/{id}` | Soft delete address | JWT (`USER`) |

### 15.11 Media

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/v1/media/upload` | Upload file (image/video) | JWT |
| `GET` | `/api/v1/media/{id}` | Get media metadata | JWT |
| `GET` | `/api/v1/media/entity/{entityType}/{entityId}` | List media for entity | JWT |
| `PUT` | `/api/v1/media/{id}/primary` | Set as primary media | JWT |
| `PUT` | `/api/v1/media/{id}/detach` | Detach from entity | JWT |
| `DELETE` | `/api/v1/media/{id}` | Soft delete media | JWT |

---

## 16. Multi-Platform Context

The backend serves three distinct client platforms:

| Platform | Client App | Owner | Auth Method |
|----------|-----------|-------|-------------|
| **Flutter Mobile** | Delivery Staff app (Android/iOS) | This team | JWT + FCM |
| **Web Platform** | Customer self-service, admin dashboards | This team | JWT |
| **Internal Tools** | Warehouse, manager, admin dashboards | This team | JWT |

The `X-User-Role` header on login is critical: it determines which platform's context the user operates in for that session.

---

## 17. SLA Configuration (Overdue Thresholds)

### 17.1 SLA Definition

A shipment is considered **overdue** when:

```
Now > DeliveryDeadline  AND
Status NOT IN { DELIVERED, RETURNED }
```

The overdue check is implemented in the `Shipment.IsOverdue()` domain method.

### 17.2 Expected Delivery Date Calculation

| Service Type | SLA |
|--------------|-----|
| `EXPRESS` | CreatedAt + 12 hours |
| `FAST` | CreatedAt + 1 day |
| `STANDARD` | CreatedAt + 3 days |
| `SUPER` | CreatedAt + 5 days |

> **Note**: Actual `DeliveryDeadline` is set on the shipment at creation time based on `DeliveryDeadlineHours` from the creation request. The above table defines default SLA values used when not explicitly provided.

### 17.3 Overdue Alert Interval

- **Initial alert**: When shipment first becomes overdue
- **Follow-up alert**: Every **24 hours** while shipment remains overdue
- **Escalation**: After **72 hours** overdue → escalate to `SUPER_ADMIN`

---

## 18. Warehouse & PostOffice Management

### 18.1 PostOffice Entity

- Represents physical distribution points / depots
- Each post office has operating hours (`PostOfficeHours`) per weekday
- Supports geo-location (latitude/longitude) for "nearby" queries
- Active/soft-delete lifecycle

### 18.2 Tracking Log & PostOffice

- Each `TrackingLog` record optionally captures `PostOfficeId` to track which hub handled the shipment at that stage
- Supports GPS coordinates (`Lat`, `Lng`) for location-aware tracking

### 18.3 Warehouse Operations (Implied)

- WAREHOUSE role manages shipment creation and assignment
- INCOMING shipments: status `CREATED`, awaiting pickup by DELIVERY
- PostOffice locations used as reference points for routing decisions

---

## 19. User Management (Admin)

### 19.1 User Lifecycle

```
CreateUser (ADMIN)
    → User account created with phone/email
    → Assigned role(s): single primary role (stored in UserSession)
    → Can have multiple roles via separate login sessions with X-User-Role header
UpdateUser (ADMIN or self)
    → Update profile, phone, email, role (ADMIN only)
ChangePassword (ADMIN or self)
    → Password changed, all sessions revoked
DeactivateUser (ADMIN)
    → IsActive = false, all tokens invalidated
```

### 19.2 User Types

| DTO | Fields | Use Case |
|-----|--------|----------|
| `IndividualCustomerDto` | phone, email, fullName, role | Individual sender/customer |
| `BusinessCustomerDto` | phone, email, companyName, customerCode, role | Business account (shop) |
| `DeliveryEmployeeDto` | phone, email, fullName, assignedPostOfficeId, role | Delivery staff |
| `BaseUserDto` | id, phone, email, fullName, role, isActive, createdAt | Common fields |

---

## 20. Media & Attachments

### 20.1 Media Entity

Represents files uploaded to the system (proof of delivery photos, signatures, failure evidence, shipment images).

### 20.2 Media Workflow

```
Client uploads: POST /api/v1/media/upload { file, entityType, entityId }
    → Media stored in Cloudinary (via MediaProcessingService)
    → Media record created in DB
    → MediaRelation links media to entity (Shipment, User, etc.)
```

### 20.3 Media Use Cases in Delivery

| Scenario | Media Type | Entity |
|----------|-----------|--------|
| Delivery proof | Photo | `Shipment` |
| Recipient signature | Image | `Shipment` |
| Failed delivery evidence | Photo | `Shipment` |
| Package condition at pickup | Photo | `Shipment` |
| Product image (catalog) | Image | `Product` |

### 20.4 Background Services

| Service | Purpose |
|---------|---------|
| `MediaTtlBackgroundService` | Auto-expire media after TTL |
| `MediaCleanupBackgroundService` | Purge deleted media from storage |
| `MediaReconciliationBackgroundService` | Reconcile DB records with Cloudinary |
| `MediaOutboxBackgroundService` | Process async media operations |

---

## Appendix: Module Index

| Module | Path | Purpose |
|--------|------|---------|
| `Shipments` | `src/Modules/Shipments/` | Core waybill/shipment management |
| `Identity` | `src/Modules/Identity/` | User auth, JWT, sessions, FCM |
| `PostOffice` | `src/Modules/PostOffice/` | Distribution points / depot management |
| `Product` | `src/Modules/Product/` | Product catalog (sender's goods) |
| `Notifications` | `src/Modules/Notifications/` | Multi-channel notification system |
| `Alerts` | `src/Modules/Alerts/` | Overdue & multi-failure alerting |
| `Media` | `src/Modules/Media/` | File upload, Cloudinary storage |
| `Reporting` | `src/Modules/Reporting/` | Dashboard, reports, Excel export |
| `ReceiverAddress` | `src/Modules/ReceiverAddress/` | Recipient address book |
| `SignalRCustom` | `src/Modules/SignalRCustom/` | SignalR hub, real-time push |
| `Tracking` | (placeholder) | Tracking page / public tracking |
| `ProductType` | `src/Modules/ProductType/` | Product type taxonomy |
