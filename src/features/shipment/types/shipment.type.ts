

export type ServiceType = "EXPRESS" | "FAST" | "SUPER";
export type PaymentType = "SENDER" | "RECEIVER";
export type PickupType = "POST_OFFICE_DROPOFF" | "HOME_PICKUP";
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

  assignedTo?: string;
}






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


export interface Shipment {
  id: string;
  trackingCode: string;
  storeShipmentCode: string | null;

  // Sender
  senderName: string;
  senderPhone: string;
  senderAddress: string;

  senderRegionProvince: string;
  senderRegionWard: string | null;

  senderCode: string;

  // Receiver
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;

  receiverRegionProvince: string;
  receiverRegionWard: string | null;

  receiverCode: string;

  // Product
  productName: string;
  productType: string;

  productCode: string | null;
  productImageUrl: string | null;

  packageCount: number;

  // Fees breakdown (có trong interface của bạn nhưng API chưa trả đủ)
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

  status: string;
  statusDisplayName?: string;

  partialDelivery?: boolean;

  totalOrderValue: number | null;

  deliveryDeadlineHours?: number | null;

  // Declared
  declaredValue: number;

  declaredValuePercentage: number;

  declaredValueFee: number;

  // Payment
  isPaymentSender: boolean;
  isPaymentReceiver: boolean;

  // COD (CÓ TRONG API nhưng bạn chưa có)
  codAmount?: number;

  // Delivery
  deliveryDeadline: string | null;
  deliveredAt: string | null;

  isOverdue: boolean;

  failedAttempts: number;

  // Location
  senderLatitude: number | null;
  senderLongitude: number | null;

  receiverLatitude: number | null;
  receiverLongitude: number | null;

  // Sign
  signedBy: string | null;
  signedAt: string | null;

  // Assignment
  assignedTo: string | null;

  assignedDriverName?: string | null;
  assignedDriverPhone?: string | null;
  assignedDriverVehicleType?: string | null;
  assignedDriverVehiclePlate?: string | null;

  assignedDriverZone?: string | null;

  driverLatitude?: number | null;
  driverLongitude?: number | null;

  currentPostOfficeId?: string | null;
  currentPostOfficeName?: string | null;

  // Notes
  notes?: string | null;

  // Media
  barcodeImageUrl?: string;
  qrCodeImageUrl?: string;
  shipmentLabelUrl?: string;
  mediaUrl?: string | null;

  // Return / cancel
  returnInitiatedAt?: string | null;
  returnReason?: string | null;

  cancelledAt?: string | null;
  cancelledBy?: string | null;
  cancelReason?: string | null;

  // Dates
  createdAt: string;
  updatedAt: string | null;

  // Tracking
  trackingLogs: TrackingLog[];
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