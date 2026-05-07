export type CustomerType = "BUSINESS" | "PERSONAL";

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  customerCode: string;
  customerType: "INDIVIDUAL" | "BUSINESS";
  customerRegionProvince: string;
  customerRegionWard: string;
  storeName?: string;
  roles: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  lat?: number | null;
  lng?: number | null;

}
export type UserRole = "ADMIN" | "STAFF" | "DELIVERY" | "CUSTOMER";



export interface CreateUserRequest {
  email: string;
  phone: string;
  password: string;
  role?: UserRole;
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

export interface UpdateDeliveryStaffRequest {
  vehicleType?: string;
  licenseNumber?: string;
}


export interface GetUsersResponse {
  users: User[];
  totalCount: number;
}
// 3. Address
 export type ProfileResponse = {
  data: {
    user: User; 
  };
  success: boolean;
  message: string | null;
  error: string | null;
};