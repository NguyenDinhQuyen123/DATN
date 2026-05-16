
export type CustomerType = "BUSINESS" | "INDIVIDUAL";

export type UserRole = "ADMIN" | "STAFF" | "DELIVERY" | "USER";

export type ProfileType =
  | "individual-customer"
  | "business-customer"
  | "staff"
  | "delivery-staff";

export interface User {
  id: string;

  profileType: ProfileType;
  customerCode: string;

  customerType: CustomerType;

  fullName: string;
  email: string | null;
  phone: string;

  address: string;

  storeName?: string | null;
  introduceCode?: string | null;

  citizenId?: string | null;
  dateOfBirth?: string | null;
  nationality?: string | null;

  customerRegionProvince: string;
  customerRegionWard: string;

  roles: UserRole[];

  isActive: boolean;

  createdAt: string;
  updatedAt: string;

  lat?: number | null;
  lng?: number | null;
}

export interface Pagination {
  currentPage: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}
export interface GetUsersResponse {
  pagination: Pagination;
  data: User[];
}
export interface CreateUserRequest {
  // required
  password: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  customerType: CustomerType;

  // location
  customerRegionProvince: string;
  customerRegionWard: string;
  address: string;

  // optional customer info
  storeName?: string | null;
  introduceCode?: string | null;

  citizenId?: string | null;
  dateOfBirth?: string | null;
  nationality?: string | null;

  // business
  taxId?: string | null;
  businessLicense?: string | null;
  businessRegistrationDate?: string | null;

  contactPerson?: string | null;
  contactPersonPhone?: string | null;

  postOfficeId?: string | null;

  confirmPassword?: string;
}

export interface UpdateUserRequest {
  email?: string;
  phone?: string;
  role?: UserRole;
}

export interface UpdateIndividualCustomerRequest {
  fullName?: string;
  address?: string;
}

export interface UpdateBusinessCustomerRequest {
  companyName?: string;
  taxCode?: string;
  address?: string;
}
export interface UpdateStaffRequest {
  postion?: string;
  department?: string;
}

export interface UpdateDeliveryStaffRequest {
  vehicleType?: string;
  licenseNumber?: string;
}