import apiClient from "@/src/shared/lib/api-client";
import { buildQuery } from "@/src/shared/utils/build-query";

import type {
  AutocompleteRequest,
  LocationSearchResponse,
} from "../types/location.type";

import type { ApiResponse } from "@/src/shared/types/api.types";

export const locationService = {


  autocomplete: async (
    params?: AutocompleteRequest
  ): Promise<ApiResponse<LocationSearchResponse>> => {
    const query = buildQuery(
      params as unknown as Record<string, unknown>
    );

    const res =
      await apiClient.get<
        ApiResponse<LocationSearchResponse>
      >(
        `/locations/autocomplete${
          query ? `?${query}` : ""
        }`
      );

    return res;
  },
 
};