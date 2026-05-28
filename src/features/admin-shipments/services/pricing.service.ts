import { apiClient } from "@/src/shared/lib";
import { CreatePricingRequest, PricingData } from "../types/pricing.type";
import { ApiResponse } from "../types/shipment.type";

export const pricingService = { 
    usePricingEstimate: (data: CreatePricingRequest) =>
    apiClient.post<ApiResponse<PricingData>>('/pricing/estimate', data)
};