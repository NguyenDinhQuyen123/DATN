import type { Service, CargoType, CalcShippingParams } from "@/src/types/shipment";

const SERVICE_BASE_FEE: Record<Service, number> = {
  SUPER: 50000,
  FAST: 30000,
  EXPRESS: 20000,
};

const SERVICE_RATE_PER_KM: Record<Service, number> = {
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

export const calcShippingFee = ({
  service,
  weight,
  distance,
  packageCount = 1,
  cargoType = "GOODS",
  declaredValue = 0,
  isDeclared = false,
}: CalcShippingParams) => {
  const base = SERVICE_BASE_FEE[service];
  const distanceFee = distance * SERVICE_RATE_PER_KM[service];
  const weightFee = weight * WEIGHT_RATE;
  const handlingFee = packageCount * PACKAGE_HANDLING_FEE;

  const shippingFee =
    (base + distanceFee + weightFee + handlingFee) *
    CARGO_MULTIPLIER[cargoType];

  const declaredFee = isDeclared
    ? declaredValue * DECLARED_PERCENT
    : 0;

  return Math.round(shippingFee + declaredFee);
};