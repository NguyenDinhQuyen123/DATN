// cash-flow.type.ts

export type MonthlyCashFlow = {
  year: number;
  month: number;
  collected: number;
  remitted: number;
  pending: number;
  shippingFees: number;
  shipmentCount: number;
};

export type CashFlow = {
  role: "SENDER" | "RECEIVER" | "DRIVER" | string;

  totalShippingFees: number;
  totalCodAmount: number;
  totalCodCollectedOnBehalf: number;
  totalRefundsReceived: number;

  shipmentCount: number;
  deliveredCount: number;
  returnedCount: number;
  cancelledCount: number;

  periodFrom: string;
  periodTo: string;

  monthlyBreakdown: MonthlyCashFlow[];
  length: number;
};
export interface CashFlowResarchRequest{
    statuses?: string;
    dateFrom?: string;
    dateTo?: string;
}