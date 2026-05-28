import { useQuery} from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { useAuth } from "@/src/shared/hooks/use-auth";
import { profileService } from "../services/profile.service";
export const useProfile = () => {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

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
