import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { profileService } from "../services/profile.service";
import { useAuth } from "@/src/shared/hooks/use-auth";
import { EditProfile } from "../types/profile.type";

export const useProfile = () => {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ["profile"],
    queryFn: profileService.getProfile,
    enabled: isAuthenticated, 
  });
};
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: EditProfile }) =>
      profileService.updatePofile(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["profile"],
        exact: true,
      });
    },
  });
};