export interface PostOffice {
  id: string;
  name: string;
  code: string;
  description?: string;
  ward: string;
  province: string;
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  isActive: boolean;
}
export type PostOfficeListResponse = {
  data: PostOffice[];
  pagination: {
    currentPage: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
  success: boolean;
  message: string | null;
  error: string | null;
};
export interface GetPostOfficesParams {
  page?: number;
  pageSize?: number;
  search?: string;
  province?: string;
  isActive?: boolean;
}

export interface GetNearbyPostOfficesParams {
  latitude: number;
  longitude: number;
  radiusKm?: number;
  page?: number;
  pageSize?: number;
  isActive?: boolean;
}


export interface HomeOffice {
  address?: string;
  customerRegionWard?: string;
  customerRegionProvince?: string;
  latitude?: number;
  longitude?: number;
};