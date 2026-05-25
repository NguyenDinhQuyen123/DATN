import {
  STATUS_ORDER,
} from "../constants/shipment.constant";
import type { ShipmentStatus } from "../types/shipment.type";

export const getCurrentStepIndex = (
  status: ShipmentStatus
) => {
  return STATUS_ORDER.indexOf(status);
};

export const isCompletedStep = (
  stepIndex: number,
  currentIndex: number
) => {
  return stepIndex <= currentIndex;
};

export const isFailedShipment = (
  status: ShipmentStatus
) => {
  return [
    "FAILED",
    "RETURNED",
    "CANCELLED",
  ].includes(status);
};