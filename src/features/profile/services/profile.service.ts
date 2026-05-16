import api from "@/src/shared/lib/api";
import type { ProfileResponse } from "../types/profile.type";

export const profileService = {
  getProfile: async () => {
    const response = await api<ProfileResponse>(
      "/v1/auth/profile",
      {
        method: "GET",
      }
    );

    return response.data.user;
  },
};