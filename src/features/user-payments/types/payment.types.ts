// Customer Payment Analytics Types

export type PaymentStatus = "PAID" | "UNPAID" | "PARTIAL" | "PENDING";

export interface PaymentRecord {
  id: string;
  shipmentId: string;
  paymentType: "SHIPPING_FEE" | "COD";
  expectedAmount: number;
  collectedAmount: number;
  isFullyCollected: boolean;
  collectedAt: string | null;
  collectionNote: string | null;
  payerType: "SENDER" | "RECEIVER";
  payerName: string;
  payerPhone: string;
  isRemitted: boolean;
  remittedAt: string | null;
  remittedBy: string | null;
}

export interface CustomerShipmentPayment {
  shipmentId: string;
  trackingCode: string;
  shippingFee: number;
  codAmount: number;
  paymentStatus: PaymentStatus;
  payments: PaymentRecord[];
}

export interface CustomerPaymentSummary {
  totalShippingFees: number;
  totalCodAmount: number;
  totalAmount: number;
  paidCount: number;
  unpaidCount: number;
  partialCount: number;
  totalShipments: number;
}

export interface DailyPaymentStats {
  date: string;
  paidShippingFees: number;
  paidCod: number;
  paidCount: number;
  unpaidCount: number;
  totalShippingFees: number;
  totalCod: number;
}

export interface CustomerPaymentSearchParams {
  dateFrom?: string;
  dateTo?: string;
  paymentStatus?: PaymentStatus;
  page?: number;
  pageSize?: number;
}
