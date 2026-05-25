import type {
  ServiceType,
  CargoType,
  CalcShippingParams,
} from "../types/shipment.type";


const SERVICE_BASE_FEE: Record<ServiceType, number> = {
  SUPER: 50000,
  FAST: 30000,
  EXPRESS: 20000,
};

const SERVICE_RATE_PER_KM: Record<ServiceType, number> = {
  SUPER: 1200,
  FAST: 800,
  EXPRESS: 500,
};

const CARGO_MULTIPLIER: Record<CargoType, number> = {
  GOODS: 1,
  DOCUMENT: 0.7,
  FRESH: 1.5,
};

const WEIGHT_RATE = 2000;
const PACKAGE_HANDLING_FEE = 2000;
const DECLARED_PERCENT = 0.01;

// ========================
// CALCULATOR
// ========================
export const calcShippingFee = ({
  service,
  weight,
  distance,
  packageCount = 1,
  cargoType = "GOODS",
  declaredValue = 0,
  isDeclared = false,
}: CalcShippingParams): number => {
  // guard data
  const safeDistance = Math.max(0, distance);
  const safeWeight = Math.max(0, weight);
  const safePackageCount = Math.max(1, packageCount);

  const base = SERVICE_BASE_FEE[service];
  const distanceFee = safeDistance * SERVICE_RATE_PER_KM[service];
  const weightFee = safeWeight * WEIGHT_RATE;
  const handlingFee = safePackageCount * PACKAGE_HANDLING_FEE;

  const shippingFee =
    (base + distanceFee + weightFee + handlingFee) *
    CARGO_MULTIPLIER[cargoType];

  const declaredFee =
    isDeclared && declaredValue > 0
      ? declaredValue * DECLARED_PERCENT
      : 0;

  return Math.round(shippingFee + declaredFee);
};