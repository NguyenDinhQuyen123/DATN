import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { profileService } from "../services/profile.service";
import { useAuth } from "@/src/shared/hooks/use-auth";
import { EditProfile } from "../types/profile.type";

export const useProfile = () => {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  // Never fetch profile on auth pages to prevent 401 loops
  const isAuthPage = pathname === '/login' || pathname === '/register';

  return useQuery({
    queryKey: ["profile"],
    queryFn: () => profileService.getProfile(),
    select: (response) => response ?? null,
    enabled: isAuthenticated && !isAuthPage,
    retry: false,
    staleTime: 0,
    gcTime: 0,
  });

};
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: EditProfile;
    }) => {
      return await profileService.updatePofile(id, data);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });
    },
  });
};