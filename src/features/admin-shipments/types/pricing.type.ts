import { ShipmentPriority } from "./shipment.type";

export type CreatePricingRequest = {
  serviceType: ShipmentPriority;
  productType: string | null;
  packageCount: number | null;
  weightKg: number | null;
  lengthCm: number | null;
  widthCm: number | null;
  heightCm: number | null;
  declaredValue: number;

  senderLatitude: number;
  senderLongitude: number;
  receiverLatitude: number;
  receiverLongitude: number;

  senderRegionProvince: string;
  senderRegionWard: string;
  receiverRegionProvince: string;
  receiverRegionWard: string;

  codAmount: number;
  isPaymentReceiver: boolean;
};

export type PricingData = {
  weightFee: WeightFee;
  distanceFee: FeeDetail;
  serviceFee: FeeDetail;
  codFee: FeeDetail;
  insuranceFee: FeeDetail;

  totalShippingFee: number;
  chargeableTo: "SENDER" | "RECEIVER";
  isCodIncluded: boolean;

  distanceKm: number | null;
  estimatedDeliveryTime: string;
};


export type WeightFee = {
  chargeableWeightKg: number;
  actualWeightKg: number;
  dimensionalWeightKg: number;
  tierDescription: string;
  ratePerKg: number;
  amount: number;
};

export type FeeDetail = {
  description: string;
  amount: number;
  detail: string | null;
};