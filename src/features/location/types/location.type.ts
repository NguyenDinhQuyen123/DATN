

export interface GeocodeSearchRequest {
  text: string;
  latitude?: number;
  longitude?: number;
  limit?: number;
  filter?: string;
}

export interface AutocompleteRequest {
  text: string;
  latitude?: number;
  longitude?: number;
  limit?: number;
}

export interface LocationSearchResponse {
  data: {
    results: LocationItem[];
  };
}
export interface LocationItem {
  placeId: string;
  formatted: string;
  name: string;
  country: string;
  city: string;
  state?: string | null;
  postcode?: string;
  street?: string;
  houseNumber?: string;

  lat: number;
  lon: number;

  distanceKm?: number;

  rawProperties?: RawProperties;
}

export interface RawProperties {
  datasource?: {
    sourcename?: string;
    attribution?: string;
    license?: string;
    url?: string;
  };

  country_code?: string;
  suburb?: string;
  iso3166_2?: string;
  result_type?: string;

  address_line1?: string;
  address_line2?: string;

  category?: string;

  timezone?: {
    name?: string;
    offset_STD?: string;
    offset_STD_seconds?: number;
    offset_DST?: string;
    offset_DST_seconds?: number;
  };

  plus_code?: string;

  rank?: {
    importance?: number;
    popularity?: number;
    confidence?: number;
    confidence_street_level?: number;
    confidence_building_level?: number;
    match_type?: string;
  };
}
export interface ReverseLocation{
  lat: number;
  lng: number;
  lon?: number;
  lang?: string;

}
export interface LocationResult {
  result: LocationItem;
  placeId: string;
  formatted: string;
  name: string;
  country: string;
  city: string;
  state: string;
  postcode: string;
  street: string;
  houseNumber: string;
  lat: number;
  lon: number;
  distanceKm: number | null;
  rawProperties: RawProperties;
}
