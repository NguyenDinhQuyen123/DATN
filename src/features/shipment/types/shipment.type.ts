

export type ServiceType = "EXPRESS" | "FAST" | "SUPER";

export type CargoType = "GOODS" | "DOCUMENT" | "FRESH";

export type PaymentType = "SENDER" | "RECEIVER";
export type ShipmentStatus = | ""
  | "CREATED"
  | "RECEIVED"
  | "IN_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "FAILED_DELIVERY"
  | "RETURNED";
 export type StatusCounts = {
  ALL: number;
  CREATED: number;
  RECEIVED: number;
  IN_TRANSIT: number;
  OUT_FOR_DELIVERY: number;
  DELIVERED: number;
  FAILED_DELIVERY: number;
  RETURNED: number;
};

// CREATE SHIPMENT REQUEST

export interface CreateShipmentRequest {
  // Sender
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderRegionProvince: string;
  senderRegionWard: string;

  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince: string;
  receiverRegionWard: string;

  // Product
  productName: string;
  packageCount: number;
  cargoType: CargoType;

  // Package size
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  weightKg: number;

  // Shipping
  shippingFee: number;
  serviceType: ServiceType;

  // Declared value
  declaredValue: number;
  declaredValuePercentage: number;
  declaredValueFee: number;

  // Delivery
  deliveryDeadlineHours: number;
  partialDelivery: boolean;

  // Notes
  notes: string;

  // Payment
  isPaymentSender: boolean;
  isPaymentReceiver: boolean;

  // Store code
  storeShipmentCode: string;
}


// SHIPMENT SEARCH

export interface ShipmentSearchRequest {
  keyword?: string;
  status?: string;

  page?: number;
  pageSize?: number;

  assignedTo?: string;
}


// PAGINATION

export interface PaginationMeta {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginationResponse<T> {
  pagination: PaginationMeta;
  data: T[];
}


// ======================================================
// TRACKING LOG
// ======================================================

export interface TrackingLog {
  id: string;

  shipmentId: string;

  postOfficeId?: string | null;

  fromStatus?: string | null;

  toStatus: string;

  note?: string | null;

  location?: string | null;

  lat?: number | null;

  lng?: number | null;

  updatedBy?: string | null;

  createdAt: string;
}


// ======================================================
// SHIPMENT RESPONSE
// ======================================================

export interface Shipment {
  id: string;

  trackingCode: string;

  storeShipmentCode: string;

  // Sender
  senderName: string;
  senderPhone: string;
  senderAddress: string;

  senderRegionProvince: string;
  senderRegionWard: string;

  senderCode: string;

  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;

  receiverRegionProvince: string;
  receiverRegionWard: string;

  receiverCode: string;

  // Product
  productName: string;

  productImageUrl?: string | null;

  packageCount: number;

  cargoType: CargoType;

  // Package
  weightKg: number;

  lengthCm: number;
  widthCm: number;
  heightCm: number;

  // Shipping
  shippingFee: number;

  serviceType: ServiceType;

  status: string;

  partialDelivery: boolean;

  // Declared
  declaredValue: number;

  declaredValuePercentage: number;

  declaredValueFee: number;

  // Payment
  isPaymentSender: boolean;

  isPaymentReceiver: boolean;

  // Delivery
  deliveryDeadline?: string;

  deliveredAt?: string | null;

  isOverdue: boolean;

  failedAttempts: number;

  // Location
  senderLatitude?: number | null;

  senderLongitude?: number | null;

  receiverLatitude?: number | null;

  receiverLongitude?: number | null;

  // Sign
  signedBy?: string | null;

  signedAt?: string | null;

  // Assignment
  assignedTo?: string | null;

  // Notes
  notes?: string;

  // Dates
  createdAt: string;

  updatedAt?: string | null;

  // Tracking
  trackingLogs: TrackingLog[];
}


// ======================================================
// UPDATE STATUS
// ======================================================

export interface UpdateShipmentStatusRequest {
  newStatus: string;

  note?: string;

  location?: string;
}


// ======================================================
// ASSIGN SHIPMENT
// ======================================================

export interface AssignShipmentRequest {
  deliveryStaffId: string;
}


// ======================================================
// RECEIVER/SENDER FORM
// ======================================================

export interface ReceiverSenderForm {
  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;

  receiverRegionProvince: string;
  receiverRegionWard: string;

  // Sender
  senderName: string;
  senderPhone: string;
  senderAddress: string;

  senderRegionProvince: string;
  senderRegionWard: string;

  // Province
  provinceCode: string;
  provinceName: string;

  // Ward
  wardCode: string;
  wardName: string;

  // Distance
  distance?: number;

  // Store
  storeShipmentCode: string;
}


// ======================================================
// PACKAGE DATA
// ======================================================

export interface PackageDataType {
  packageCount: number;

  cargoType: CargoType;

  lengthCm: number;
  widthCm: number;
  heightCm: number;

  volumetricWeight: number;

  chargeableWeight: number;
}


// ======================================================
// SHIPPING CALCULATION
// ======================================================

export interface CalcShippingParams {
  service: ServiceType;

  weight: number;

  distance: number;

  packageCount?: number;

  cargoType?: CargoType;

  declaredValue?: number;

  isDeclared?: boolean;
}


// ======================================================
// PAYMENT
// ======================================================

export interface PaymentData {
  isPaymentSender: boolean;

  isPaymentReceiver: boolean;
}

export interface CODInfo {
  codAmount: number;

  declaredValue: number;

  isDeclaredChecked: boolean;
}

export interface ShipmentFormData {
  paymentMethod: PaymentType;

  codAmount?: number;

  declaredValue?: number;

  isDeclaredChecked?: boolean;
}