"use client";

import { useQuery } from "@tanstack/react-query";

import { locationService } from "../services/location.service";

import type {
  AutocompleteRequest,
  GeocodeSearchRequest,
  ReverseLocation,
} from "../types/location.type";


export const useLocationSearch = (
  params?: GeocodeSearchRequest
) => {
  return useQuery({
    queryKey: ["location-search", params],
    queryFn: () =>
      locationService.search(params),
    enabled: !!params?.text,
  });
};


export const useLocationAutocomplete = (
  params?: AutocompleteRequest
) => {
  return useQuery({
    queryKey: [
      "location-autocomplete",
      params,
    ],
    queryFn: () =>
      locationService.autocomplete(
        params
      ),
    enabled: !!params?.text,
  });
};
export const useLocationReverse = (
  params?: ReverseLocation
) => {
  return useQuery({
    queryKey: ["location-reverse", params],

    queryFn: () =>
      locationService.reverseLocation(params),

    enabled:
      params?.lat !== null &&
      params?.lng !== null,
  });
};