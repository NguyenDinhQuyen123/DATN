export type PaymentType = "SHIPPING_FEE" | "COD";
export type PayerType = "SENDER" | "RECEIVER";

export interface PaymentRecord {
  id: string;
  shipmentId: string;
  collectedByUserId: string;
  paymentType: PaymentType;
  expectedAmount: number;
  collectedAmount: number;
  isFullyCollected: boolean;
  collectedAt: string | null;
  collectionNote: string | null;
  payerType: PayerType;
  payerName: string;
  payerPhone: string;
  isRemitted: boolean;
  remittedAt: string | null;
  remittedBy: string | null;
  remittanceNote: string | null;
  createdAt: string;
}

export interface DailyBreakdown {
  date: string;
  collected: number;
  remitted: number;
  pending: number;
  count: number;
}

export interface PaymentSummary {
  totalCollected: number;
  totalRemitted: number;
  pendingRemittance: number;
  collectedCount: number;
  remittedCount: number;
  pendingCount: number;
  dailyBreakdown: DailyBreakdown[];
}

export interface PendingRemittance {
  driverId: string;
  driverName: string | null;
  totalPendingAmount: number;
  pendingCount: number;
  oldestPendingDate: string;
}

export interface RemitPaymentsResult {
  remittedCount: number;
  totalRemittedAmount: number;
  remainingPending: number;
  remittedPaymentIds: string[];
}

export interface CustomerShipmentPayment {
  shipmentId: string;
  trackingCode: string;
  shippingFee: number;
  codAmount: number;
  paymentStatus: "PAID" | "UNPAID" | "PARTIAL" | "PENDING";
  payments: PaymentRecord[];
}

export interface PaymentSearchParams {
  deliveryStaffId?: string;
  dateFrom?: string;
  dateTo?: string;
  paymentType?: PaymentType;
  isRemitted?: boolean;
  page?: number;
  pageSize?: number;
}
