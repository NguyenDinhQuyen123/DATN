import apiClient from "@/src/shared/lib/api-client";
import { buildQuery } from "@/src/shared/utils/build-query";

import type {
  AutocompleteRequest,
  GeocodeSearchRequest,
  LocationResult,
  LocationSearchResponse,
  ReverseLocation,
} from "../types/location.type";

import type { ApiResponse, PaginatedResponse } from "@/src/shared/types/api.types";

export const locationService = {
  search: async (
    params?: GeocodeSearchRequest
  ): Promise<PaginatedResponse<LocationSearchResponse>> => {
    const query = buildQuery(
      params as unknown as Record<string, unknown>
    );

    const res =
      await apiClient.get<
        PaginatedResponse<LocationSearchResponse>
      >(
        `/locations/search${
          query ? `?${query}` : ""
        }`
      );

    return res;
  },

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
  reverseLocation: async (
    params?: ReverseLocation
  ): Promise<ApiResponse<LocationResult>> => {
    const query = buildQuery(
      params as unknown as Record<string, unknown>
    );

    const res =
      await apiClient.get<
        ApiResponse<LocationResult>
      >(
        `/locations/reverse${
          query ? `?${query}` : ""
        }`
      );

    return res;
  },
};