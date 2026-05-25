export interface Profile {
  fullName: string;

  phone: string;

  address: string;

  customerRegionProvince: string;

  customerRegionWard: string;
}

export interface FullProfile extends Profile {
  profileType: string;
  customerCode: string;
  customerType: string;

  storeName: string;
  email: string;

  introduceCode: string;

  citizenId: string;
  dateOfBirth: string;
  nationality: string;

  roles: string[];

  preferredLanguage: string;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;

  lat: number | null;
  lng: number | null;
}
export interface EditProfile {
  storeName?: string;
  address?: string;
  customerRegionProvince?: string;
  customerRegionWard?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  lat?: number | null;
  lng?: number | null;
}
