export interface Profile {
  fullName: string;

  phone: string;

  address: string;

  customerRegionProvince: string;

  customerRegionWard: string;
}

export interface FullProfile extends Profile {
  id ?: string;

  postOfficeId: string;
  postOffice: PostOffice;
  profileType: string;
  customerCode: string;
  customerType: string;
  firebaseUid: string | null;
  reportsToUserId: string | null;

  fcmTokens: string[];  isDeleted: boolean;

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
export interface PostOffice {
  id: string;
  name: string;
  province: string;
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  postOfficeHours: unknown[];
}
export interface EditProfile {
  id: string;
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
