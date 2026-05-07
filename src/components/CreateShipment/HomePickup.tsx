import { useEffect } from "react";
import type { HomeOffice } from "@/src/types/postOffice";

type Props = {
  user: HomeOffice | null;
  onChange?: (data: {
    pickupProvince?: string;
    pickupWard?: string;
  }) => void;
};

export default function HomePickup({ user, onChange }: Props) {
  const address = user?.address || "";

  const region = {
    province: user?.customerRegionProvince || "",
    ward: user?.customerRegionWard || "",
  };

  useEffect(() => {
    if (!user) return;

    onChange?.({
      pickupProvince: region.province,
      pickupWard: region.ward,
    });
  }, [user]);

  // UI render sau
  if (!user) {
    return (
      <div className="border rounded-lg p-3 text-sm text-gray-400">
        Đang tải thông tin người gửi...
      </div>
    );
  }

  return (
    <div className="border rounded-lg p-3 text-sm">
      {address}, {region.ward}, {region.province}
    </div>
  );
}