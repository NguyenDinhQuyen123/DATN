export interface Province {
  code: string;
  name: string;
}

export interface Ward {
  code: string;
  name: string;
}

export interface ProvinceApi {
  id: string;
  provinceCode: string;
  provinceName: string;
}

export interface WardApi {
  id: string;
  wardCode: string;
  wardName: string;
}

export type RegionResponse<T> = {
  data: T[];
  success: boolean;
  message: string | null;
  error: string | null;
};