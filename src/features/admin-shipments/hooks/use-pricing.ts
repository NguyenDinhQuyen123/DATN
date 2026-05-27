import { useQuery } from "@tanstack/react-query";
import { pricingService } from "../services/pricing.service";
import { CreatePricingRequest } from "../types/pricing.type";


export const usePricingEstimate = (
  data: CreatePricingRequest | null
) => {
  return useQuery({
    queryKey: ["pricing-estimate", data],
    queryFn: () => pricingService.usePricingEstimate(data!),

    enabled: !!data, 

    staleTime: 0,
    gcTime: 0,

    refetchOnWindowFocus: false,
    retry: false,
  });
};