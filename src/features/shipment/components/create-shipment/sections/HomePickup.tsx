"use client";

import { useEffect, useRef } from "react";
import { useProfile } from "@/src/features/profile/hooks/useProfile";

type Props = {
  onChange?: (data: {
    pickupProvince?: string;
    pickupWard?: string;
  }) => void;
};

export default function HomePickup({ onChange }: Props) {
  const { data: user, isLoading } = useProfile();

  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!user) return;

    onChangeRef.current?.({
      pickupProvince: user.customerRegionProvince ?? "",
      pickupWard: user.customerRegionWard ?? "",
    });
  }, [user]);

  if (isLoading) {
    return (
      <div className="border rounded-lg p-3 text-sm text-gray-400">
        Đang tải thông tin người gửi...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="border rounded-lg p-3 text-sm text-gray-400">
        Không tìm thấy thông tin địa chỉ
      </div>
    );
  }

  return (
    <div className="border rounded-lg p-3 text-sm space-y-1">
      <p className="font-medium text-gray-700">
        {user.address || "Chưa có địa chỉ"}
        {user.customerRegionWard && user.customerRegionProvince
          ? `, ${user.customerRegionWard}, ${user.customerRegionProvince}`
          : ""}
      </p>
    </div>
  );
}