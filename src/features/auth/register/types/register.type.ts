export interface RegisterRequest {
  email: string;
  phone: string;
  password: string;

  customerType: "BUSINESS" | "INDIVIDUAL";

  storeName: string;

  introduceCode?: string;

  address: string;

  customerRegionProvince: string;
  customerRegionWard: string;
  latitude?: number;
  longitude?: number;
}
