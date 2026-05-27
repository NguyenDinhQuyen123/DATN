

export type ServiceType = "STANDARD" | "EXPRESS" | "URGENT" ;
export type PaymentType = "SENDER" | "RECEIVER";

export type DropoffMethod = "POST_OFFICE_DROPOFF" | "HOME_PICKUP";

export type ShipmentStatus =
  |"ALL"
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

export type StatusCounts = {
  ALL: number;
  CREATED: number;
  COLLECTED: number;

  TRANSPORTING: number;
  ARRIVED: number;

  RECEIVED: number;
  IN_TRANSIT: number;

  OUT_FOR_DELIVERY: number;
  DELIVERED: number;

  FAILED_DELIVERY: number;

  RETURN_INITIATED: number;
  RETURNING: number;
  RETURN_COMPLETED: number;

  RETURNED: number;
  CANCELLED: number;
};
// ------------------------------------------
// 1. Create Shipment
// ------------------------------------------

export interface CreateShipmentRequest {
  // Sender
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderRegionProvince: string | null;
  senderRegionWard: string | null;
  senderLatitude: number | null;
  senderLongitude: number | null;
  senderCode?: string | null;

  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince: string | null;
  receiverRegionWard: string | null;
  receiverLatitude: number | null;
  receiverLongitude: number | null;
  receiverCode?: string | null;

  // Product
  productName: string;
  productType: string;
  productCode: string | null;
  productImageUrl?: string | null;
  packageCount: number;

  // Package
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  weightKg: number;

  // Shipping
  serviceType: ServiceType;
  shippingFee: number;
  totalOrderValue: number | null;

  // Declared
  declaredValue: number;
  declaredValuePercentage: number;
  declaredValueFee: number;

  // Delivery
  deliveryDeadlineHours?: number | null;

  // Notes
  notes?: string | null;

  // Payment
  isPaymentSender: boolean;
  isPaymentReceiver: boolean;

  // Store
  storeShipmentCode?: string | null;
  dropoffMethod?: DropoffMethod;
  dropoffPostOfficeId?: string | null;
  dropoffPostOfficeCode?: string;
}

// a. Service
 export type ServiceOption = {
  value: ServiceType;
  title: string;
  desc: string;
};
   
// 2.ProductForm 
export interface PackageForm {
  productName: string;
  productType: string;
  productCode: string | null;
  productImageUrl?: string | null;
  packageCount: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  weightKg: number;
}

export interface AddressPickup{
  senderLatitude: number | null;
  senderLongitude: number | null;
}
export interface CreateCheckoutReview {
  serviceType: ServiceType;
  productType: string;

  packageCount: number;

  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;

  declaredValue: number;

  senderLatitude: number;
  senderLongitude: number;

  receiverLatitude: number;
  receiverLongitude: number;

  senderRegionProvince: string;
  senderRegionWard: string;

  receiverRegionProvince: string;
  receiverRegionWard: string;
}

export interface CheckoutResponse {
  shippingFee: number;
  totalOrderValue: number;
  deliveryDeadlineHours?: number | null;

}
export interface ShipmentSearchRequest {
  trackingCode?: string;
  storeShipmentCode?: string;
  senderName?: string;
  receiverName?: string;
  senderPhone?: string;
  receiverPhone?: string;
  status?: string;
  CreatedFrom?: string;
  CreatedTo?: string;
  createdByUserId?: string;
  page?: number;
  pageSize?: number;
  Search?: string;
  assignedTo?: string;
}






export interface TrackingLog {
  id: string;

  shipmentId: string;

  postOfficeId?: string | null;

  fromStatus?: string | null;

  toStatus?: string | null;

  note?: string | null;

  location?: string | null;

  lat?: number | null;

  lng?: number | null;

  updatedBy?: string | null;

  createdAt: string;
  performedBy?: string | null;
}


export interface Shipment {
  id: string;
  trackingCode: string;
  storeShipmentCode?: string;

  // Sender
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderRegionProvince: string;
  senderRegionWard?: string;
  senderCode: string;

  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince: string;
  receiverRegionWard?: string;
  receiverCode: string;

  // Product
  productName: string;
  productType: string;
  productCode?: string;
  productImageUrl?: string;
  packageCount: number;

  // Fees
  totalFee?: number;
  distanceFee?: number;
  weightFee?: number;
  serviceFee?: number;

  // Package
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;

  // Shipping
  shippingFee: number;
  serviceType: ServiceType;
  status: ShipmentStatus;
  statusDisplayName?: string;
  partialDelivery?: boolean;
  totalOrderValue?: number;
  deliveryDeadlineHours?: number;   // number | null → remove null
  estimatedDeliveryTime?: number;   // number | null → remove null

  // Declared
  declaredValue: number;
  declaredValuePercentage: number;
  declaredValueFee: number;

  // Payment
  isPaymentSender: boolean;
  isPaymentReceiver: boolean;
  codAmount?: number;

  // Delivery
  deliveryDeadline?: string;
  deliveredAt?: string;
  isOverdue: boolean;
  failedAttempts: number;

  // Location
  senderLatitude?: number;
  senderLongitude?: number;
  receiverLatitude?: number;
  receiverLongitude?: number;

  // Sign
  signedBy?: string;
  signedAt?: string;

  // Assignment
  assignedTo?: string;
  assignedDriverName?: string;        // string | null → remove null
  assignedDriverPhone?: string;       // string | null → remove null
  assignedDriverVehicleType?: string; // string | null → remove null
  assignedDriverVehiclePlate?: string;// string | null → remove null
  assignedDriverZone?: string;        // string | null → remove null
  driverLatitude?: number;            // number | null → remove null
  driverLongitude?: number;           // number | null → remove null
  currentPostOfficeId?: string;       // string | null → remove null
  currentPostOfficeName?: string;     // string | null → remove null

  // Notes
  notes?: string;                     // string | null → remove null

  // Media
  barcodeImageUrl?: string;
  qrCodeImageUrl?: string;
  shipmentLabelUrl?: string;
  mediaUrl?: string;                  // string | null → remove null

  // Return / cancel
  returnInitiatedAt?: string;         // string | null → remove null
  returnReason?: string;              // string | null → remove null
  cancelledAt?: string;               // string | null → remove null
  cancelledBy?: string;               // string | null → remove null
  cancelReason?: string;              // string | null → remove null

  // Dates
  createdAt: string;
  updatedAt?: string;                 // string | null → remove null

  // Tracking
  trackingLogs: TrackingLog[];
   routes?: ShipmentRoute[];
}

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


export interface UpdateShipmentStatusRequest {
  newStatus: string;

  note?: string;

  location?: string;
}


export interface AssignShipmentRequest {
  deliveryStaffId: string;
}


// ======================================================
// RECEIVER/SENDER FORM
// ======================================================

export interface  ReceiverSenderForm {
  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince: string;
  receiverRegionWard: string;
  receiverLongitude: number;
  receiverLatitude: number;
  senderLatitude: number;
  senderLongitude: number;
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

  productType?: string;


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

 productType?: string;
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