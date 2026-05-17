import { User } from "@/src/features/user/types/user.type";


export type LoginResponse = {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: string; 
};
export type LoginWithFirebaseRequest = {
  firebaseUid: string;
  fcmToken?: string;
};
export type VerifyPhoneOtpRequest = {
  phoneNumber: string;
  firebaseIdToken: string;
};
export type AuthUser = {
  id: string;
  email?: string;
  role?: string;
  fullName?: string;
};