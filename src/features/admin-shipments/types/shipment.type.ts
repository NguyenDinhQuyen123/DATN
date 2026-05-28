// ─── Enums / Literals ────────────────────────────────────────────────────────

import { ProductType } from "../../admin-product-types/types/productType.type";

export type ShipmentStatus =
  | "ALL"
  | "CREATED"
  | "COLLECTED"
  | "TRANSPORTING"
  | "ARRIVED"
  | "RECEIVED"
  | "IN_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "FAILED_DELIVERY"
  | "RETURN_INITIATED"
  | "RETURNING"
  | "RETURN_COMPLETED"
  | "RETURNED"
  | "CANCELLED";

// Aliases for backward compatibility with old frontend status names
export type LegacyShipmentStatus =
  | "PENDING"     // → CREATED
  | "PICKED_UP"   // → COLLECTED
  | "IN_TRANSIT"
  | "AT_POST"     // → ARRIVED
  | "DELIVERING"  // → OUT_FOR_DELIVERY
  | "DELIVERED"
  | "FAILED"      // → FAILED_DELIVERY
  | "RETURNED"
  | "CANCELLED";

export type ShipmentPriority = "STANDARD" | "EXPRESS" | "URGENT" ;

export type ShipmentType =
  | "DOCUMENT"
  | "PARCEL"
  | "FRAGILE"
  | "BULKY"
  | "FOOD"
  | "ELECTRONICS"
  | string; // allow any string from BE

// ─── Sub-models ───────────────────────────────────────────────────────────────

/** Mapped from BE DriverDto — represents a delivery driver. */
export interface Shipper {
  id: string;
  name: string;
  phone: string;
  vehicleType?: string;
  vehiclePlate?: string;
  deliveryZone?: string;
  rating?: number;
  deliveries?: number;
}

/** Mapped from BE TrackingLogDto — a single tracking log entry. */
export interface TrackingLog {
  id: string;
  shipmentId: string;
  postOfficeId?: string | null;
  postOfficeName?: string;
  fromStatus?: string | null;
  toStatus?: string | null;
  note?: string | null;
  location?: string | null;
  lat?: number | null;
  lng?: number | null;
  updatedBy?: string | null;
  createdAt: string;
}

/** Mapped from BE DeliveryAttemptDto. */
export interface DeliveryAttempt {
  id: string;
  shipmentId: string;
  attemptNumber: number;
  attemptedAt: string;
  isSuccess: boolean;
  signedByName?: string;
  signedAt?: string;
  deliveryNote?: string;
  failReason?: string;
  failNote?: string;
  latitude?: number;
  longitude?: number;
  locationDescription?: string;
  deliveryPhotoUrls: string[];
  signatureUrls: string[];
  failPhotoUrls: string[];
  deliveryStaffId: string;
  deliveryStaffName?: string;
  deliveryStaffPhone?: string;
  createdAt: string;
}

/** Mapped from BE ShipmentRouteDto. */
export interface ShipmentRoute {
  id: string;
  shipmentId: string;
  legNumber: number;
  originPostOfficeId?: string;
  originPostOfficeName?: string;
  originAddress?: string;
  destinationPostOfficeId?: string;
  destinationPostOfficeName?: string;
  destinationAddress?: string;
  vehicleType: string;
  vehicleTypeDisplayName?: string;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  departedAt?: string;
  estimatedArrivalAt?: string;
  actualArrivalAt?: string;
  isActive: boolean;
  notes?: string;
  createdAt: string;
}

// ─── Main model ───────────────────────────────────────────────────────────────

/**
 * Mapped from BE ShipmentDto.
 * This is the canonical model — all service/hook/component code should use this.
 */
export interface Shipment {
  id: string;
  trackingCode: string;
  storeShipmentCode?: string;

  // Sender
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderRegionProvince?: string;
  senderRegionWard?: string;
  senderCode?: string;
  senderLatitude?: number;
  senderLongitude?: number;

  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince?: string;
  receiverRegionWard?: string;
  receiverCode?: string;
  receiverLatitude?: number;
  receiverLongitude?: number;

  // Classification
  productType?: string;
  productName?: string;
  productImageUrl?: string;
  productCode?: string;
  packageCount?: number;
  lengthCm?: number;
  widthCm?: number;
  heightCm?: number;
  weightKg: number;

  // Financials
  shippingFee: number;
  codAmount?: number;
  totalOrderValue?: number;
  declaredValue?: number;
  declaredValuePercentage?: number;
  declaredValueFee?: number;
  serviceType?: string;
  isPaymentSender: boolean;
  isPaymentReceiver: boolean;

  // Assignment — mapped from BE AssignedTo + driver info fields
  assignedTo?: string;         // driver user id
  assignedDriverName?: string;
  assignedDriverPhone?: string;
  assignedDriverVehicleType?: string;
  assignedDriverVehiclePlate?: string;
  assignedDriverZone?: string;
  driverLatitude?: number;
  driverLongitude?: number;

  // Status
  status: ShipmentStatus;
  statusDisplayName?: string;
  isOverdue: boolean;
  failedAttempts: number;
  notes?: string;
  deliveryDeadline?: string;

  // POD (Proof of Delivery)
  signedBy?: string;
  signedAt?: string;
  mediaUrl?: string;
  shipmentLabelUrl?: string;

  // PostOffice tracking
  currentPostOfficeId?: string;
  currentPostOfficeName?: string;

  // Delivery
  deliveredAt?: string;

  // Return
  returnInitiatedAt?: string;
  returnReason?: string;

  // Cancel
  cancelledAt?: string;
  cancelledBy?: string;
  cancelReason?: string;

  // Timestamps
  createdAt: string;
  updatedAt?: string;
  deliveryDeadlineHours?: number;
  estimatedDeliveryTime?: number;
  // Related
  trackingLogs?: TrackingLog[];
  deliveryAttempts?: DeliveryAttempt[];
  routes?: ShipmentRoute[];
  dropoffMethod?: "HOME_PICKUP" | "POST_OFFICE_DROPOFF";

}

/** Legacy adapter — maps BE ShipmentDto to the old frontend Shipment shape for backward compat */
export function toLegacyShipment(s: Shipment): LegacyShipment {
  const statusMap: Record<string, LegacyShipment["status"]> = {
    CREATED: "PENDING",
    COLLECTED: "PICKED_UP",
    ARRIVED: "AT_POST",
    OUT_FOR_DELIVERY: "DELIVERING",
    FAILED_DELIVERY: "FAILED",
  };

  const shipper: Shipper | null =
    s.assignedTo && s.assignedDriverName
      ? {
          id: s.assignedTo,
          name: s.assignedDriverName,
          phone: s.assignedDriverPhone ?? "",
          vehicleType: s.assignedDriverVehicleType,
          vehiclePlate: s.assignedDriverVehiclePlate,
          deliveryZone: s.assignedDriverZone,
        }
      : null;

  return {
    id: s.id,
    trackingCode: s.trackingCode,
    customer: s.senderName,
    customerId: s.senderCode ?? "",
    sender: s.senderName,
    senderPhone: s.senderPhone,
    senderAddr: s.senderAddress,
    receiver: s.receiverName,
    receiverPhone: s.receiverPhone,
    receiverAddr: s.receiverAddress,
    shipper,
    region: s.receiverRegionProvince ?? "",
    type: (s.productType ?? "PARCEL") as LegacyShipment["type"],
    status: statusMap[s.status] ?? (s.status as LegacyShipment["status"]),
    priority: "STANDARD" as LegacyShipment["priority"],
    weight: s.weightKg,
    width: s.widthCm,
    height: s.heightCm,
    length: s.lengthCm,
    fee: s.shippingFee,
    codAmount: s.codAmount,
    notes: s.notes,
    postOfficeId: s.currentPostOfficeId,
    postOfficeName: s.currentPostOfficeName,
    estimatedAt: s.deliveryDeadline,
    deliveredAt: s.deliveredAt,
    createdAt: s.createdAt,
    updatedAt: s.updatedAt ?? s.createdAt,
    trackingLogs: (s.trackingLogs ?? []).map((log) => ({
      id: log.id,
      shipmentId: log.shipmentId,
      postOfficeId: log.postOfficeId,
      postOfficeName: log.postOfficeName,
      fromStatus: log.fromStatus,
      toStatus: log.toStatus,
      updatedBy: log.updatedBy,
      note: log.note ?? "",
      location: log.location ?? "",
      lat: log.lat,
      lng: log.lng,
      createdAt: log.createdAt,
    })),
  };
}

/** Legacy shape — kept for backward compatibility with old components */
export interface LegacyShipment {
  id: string;
  trackingCode: string;
  customer: string;
  customerId: string;
  sender: string;
  senderPhone: string;
  senderAddr: string;
  receiver: string;
  receiverPhone: string;
  receiverAddr: string;
  shipper: Shipper | null;
  region: string;
  type: ShipmentType;
  status: LegacyShipmentStatus;
  priority: ShipmentPriority;
  weight: number;
  width?: number;
  height?: number;
  length?: number;
  fee: number;
  codAmount?: number;
  notes?: string;
  postOfficeId?: string;
  postOfficeName?: string;
  estimatedAt?: string;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
  trackingLogs: TrackingLog[];
}

// ─── DTOs ────────────────────────────────────────────────────────────────────

export interface CreateShipmentDto {
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderRegionProvince?: string;
  senderRegionWard?: string;
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince?: string;
  receiverRegionWard?: string;
  productName?: string;
  packageCount?: number | null;
  productType?: string  | null;
  weightKg: number | null;
  shippingFee?: number;
  serviceType?: ShipmentPriority;
  notes?: string;
  deliveryDeadlineHours?: number;
  codAmount?: number;
  declaredValue?: number;
  declaredValuePercentage?: number;
  declaredValueFee?: number;
  lengthCm?: number | null;
  widthCm?: number | null;
  heightCm?: number  | null;
  totalOrderValue?: number;
  senderLatitude?: number;
  senderLongitude?: number;
  receiverLatitude?: number;
  receiverLongitude?: number;
  productImageUrl?: string | null;
  productCode?: string;
  isPaymentSender?: boolean;
  isPaymentReceiver?: boolean;
  storeShipmentCode?: string;
}

export interface UpdateShipmentDto {
  status?: ShipmentStatus;
  notes?: string;
  deliveryDeadline?: string;
}

export interface GetShipmentsParams {
  trackingCode?: string;
  storeShipmentCode?: string;
  senderName?: string;
  receiverName?: string;
  senderPhone?: string;
  receiverPhone?: string;
  status?: string;
  createdFrom?: string;
  createdTo?: string;
  assignedTo?: string;
  page?: number;
  pageSize?: number;
  Search?: string;
}

// ─── Assign / Dispatch DTOs ──────────────────────────────────────────────────

export interface AssignShipmentRequest {
  deliveryStaffId: string;
}

export interface ReassignShipmentRequest {
  newDriverId: string;
  reason?: string;
}

export interface CancelShipmentRequest {
  reason?: string;
}

export interface UpdateShipmentStatusRequest {
  newStatus: ShipmentStatus;
  note?: string;
  location?: string;
  signedBy?: string;
  signedAt?: string;
  deliveredAt?: string;
  mediaUrl?: string;
  deliveryPhotoUrls?: string[];
  signatureUrls?: string[];
  latitude?: number;
  longitude?: number;
  failReason?: string;
  failNote?: string;
  failPhotoUrls?: string[];
  vehicleType?: string;
  postOfficeId?: string | null;
  postOfficeName?: string;
  deliveryStaffId?: string;
}

export interface DispatchShipmentRequest {
  preferredDriverId?: string;
}

// ─── Driver ─────────────────────────────────────────────────────────────────

export interface Driver {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  vehicleType?: string;
  vehicleTypeDisplayName?: string;
  vehicleLicensePlate?: string;
  deliveryZone?: string;
  isDrivingLicenseValid?: boolean;
  licenseExpiryDate?: string;
  completedDeliveries?: number;
  averageRating?: number;
  postOfficeId?: string | null;
  postOfficeName?: string;
  lat?: number;
  lng?: number;
  isActive: boolean;
  createdAt: string;
}

export interface GetDriversParams {
  zone?: string;
  vehicleType?: string;
  postOfficeId?: string | null;
  isActive?: boolean;
  licenseValid?: boolean;
}

// ─── API ─────────────────────────────────────────────────────────────────────

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: Pagination;
  message?: string;
}

// ─── UI config ───────────────────────────────────────────────────────────────

export interface ShipmentStatusConfig {
  label: string;
  dot: string;
  bg: string;
  text: string;
  border: string;
}
