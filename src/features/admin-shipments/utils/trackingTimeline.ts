import {
  STATUS_ORDER,
} from "../constants/shipment.constant";

export const getCurrentStepIndex = (
  status: string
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
  status: string
) => {
  return [
    "FAILED",
    "RETURNED",
    "CANCELLED",
  ].includes(status);
};