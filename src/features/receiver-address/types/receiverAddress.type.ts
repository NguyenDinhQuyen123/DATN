
export type PaginationMeta = {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
};


export type ApiResponse<T> = {
  success: boolean;
  message: string | null;
  error: string | null;
  data: T;
  timestamp: string;
};


export type ReceiverAddress = {
  id: string;
  customerCode: string;
  storeName: string;

  name: string;
  contacts: string;
  company: string;
  country: string;

  regionProvince: string;
  regionWard: string;
  area: string;

  address: string;
  originalAddress: string;

  defaultAddress: boolean;
  notes: string | null;

  regionProvinceCode: string;
  regionWardCode: string;
  areaCode: string;
};


export type CreateReceiverAddressRequest = {
  storeName?: string;

  name: string;
  contacts: string;

  company?: string;
  country?: string;

  regionProvince: string;
  regionWard: string;

  area?: string;

  address: string;
  originalAddress?: string;

  defaultAddress?: boolean;

  notes?: string;

  regionProvinceCode: string;
  regionWardCode: string;
  areaCode: string;
};

export type UpdateReceiverAddressRequest =
  Partial<CreateReceiverAddressRequest>;


export type GetReceiverAddressesParams = {
  page?: number;
  pageSize?: number;
  search?: string;
};

export type PaginatedResponse<T> = {
  pagination: PaginationMeta;
  data: T;
  success: boolean;
  message: string | null;
  error: string | null;
  timestamp: string;
};


export type ReceiverAddressListResponse =
  PaginatedResponse<ReceiverAddress[]>;