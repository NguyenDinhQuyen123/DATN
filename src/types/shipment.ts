
// 1. CreateShipmentRequest
export interface CreateShipmentRequest {
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderRegionProvince: string;
  senderRegionWard: string;

  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverRegionProvince: string;
  receiverRegionWard: string;

  productName: string;
  packageCount: number;
  cargoType: "GOODS" | "DOCUMENT" | "FRESH";

  lengthCm: number;
  widthCm: number;
  heightCm: number;
  weightKg: number;

  shippingFee: number;
  serviceType: "FAST" | "EXPRESS" | "SUPER";

  declaredValue: number;
  declaredValuePercentage: number;
  declaredValueFee: number;

  deliveryDeadlineHours: number;
  partialDelivery: boolean;

  notes: string;

  isPaymentSender: boolean;
  isPaymentReceiver: boolean;

  storeShipmentCode: string;
}
// 2. ReceiverSenderForm 
export interface ReceiverSenderForm {
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;

  receiverRegionProvince: string;
  receiverRegionWard: string;

  provinceCode: string;
  provinceName: string;
  wardCode: string;
  wardName: string;
  distance?: number;

  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderRegionProvince: string;
  senderRegionWard: string;
  storeShipmentCode: string;
}

// 3. ServiceType
export type Service = "EXPRESS" | "FAST" | "SUPER";

export type CargoType = "GOODS" | "DOCUMENT" | "FRESH";

export type CalcShippingParams = {
  service: Service;
  weight: number;
  distance: number;
  packageCount?: number;
  cargoType?: CargoType;
  declaredValue?: number;
  isDeclared?: boolean;
};
//4. Pick up method
export type UserAddress = {
  address?: string;
  customerRegionWard?: string;
  customerRegionProvince?: string;
};
export type PickupType = "HOME" | "POST_OFFICE";
// 5. Package information

export type PackageDataType = {
  weightKg: number;
  volumetricWeight: number;
  chargeableWeight: number;
  packageCount: number;
  cargoType: CargoType;
  productName: string;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
};

// 6.   Payment method data type
export type PaymentType = "sender" | "receiver";

export type PaymentData = {
  isPaymentSender: boolean;
  isPaymentReceiver: boolean;
};

export interface ShipmentSearchRequest {
  keyword?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}

export interface UpdateShipmentStatusRequest {
  newStatus: string;
  note?: string;
  location?: string;
}

export interface AssignShipmentRequest {
  deliveryStaffId: string;
}
// 7. Region
export interface Province {
  code: string;
  name: string;
}

export interface Ward {
  code: string;
  name: string;
}
export interface ProvinceApi {
  id: string;
  provinceCode: string;
  provinceName: string;
};

export interface WardApi {
  id: string;
  wardCode: string;
  wardName: string;
};
export type RegionResponse<T> = {
  data: T[];
  success: boolean;
  message: string | null;
  error: string | null;
};

// 👉 COD & Declared
export interface CODInfo {
  codAmount: number;
  declaredValue: number;
  isDeclaredChecked: boolean;
}

export interface CreateShipmentPayload {
  paymentMethod: PaymentType;

  codAmount?: number;
  declaredValue?: number;


}


export interface ShipmentFormData {
  paymentMethod: PaymentType;

  codAmount: number;
  declaredValue: number;
  isDeclaredChecked: boolean;
}


