"use client";

import { useQuery } from "@tanstack/react-query";

import { locationService } from "../services/location.service";

import type {
  AutocompleteRequest,
} from "../types/location.type";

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
