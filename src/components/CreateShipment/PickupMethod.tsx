"use client";

import { useState } from "react";
import { useAuth } from "@/src/hooks/useAuth";
import { usePostOffice } from "@/src/hooks/usePostOffice";
import type { HomeOffice } from "@/src/types/postOffice";
import { PickupType } from "@/src/types/shipment";

import HomePickup from "./HomePickup";
import PostOfficePickup from "./PostOfficePickup";

type Props = {
  onChange?: (data: {
    pickupProvince?: string;
    pickupWard?: string;
  }) => void;
};

export default function PickupMethod({ onChange }: Props) {
  const { user } = useAuth() as { user: HomeOffice | null };
  const { getNearby, getAll } = usePostOffice();

  const [pickupType, setPickupType] = useState<PickupType>("HOME");

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-4">
      <h2 className="font-semibold text-xl text-red-500">
        3. Hình thức lấy hàng
      </h2>

      {/* RADIO */}
      <div className="flex gap-6">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={pickupType === "HOME"}
            onChange={() => setPickupType("HOME")}
          />
          Lấy tại nhà
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={pickupType === "POST_OFFICE"}
            onChange={() => setPickupType("POST_OFFICE")}
          />
          Bưu cục
        </label>
      </div>

      {/* HOME */}
      {pickupType === "HOME" && (
        <HomePickup user={user} onChange={onChange} />
      )}

      {/* POST OFFICE */}
      {pickupType === "POST_OFFICE" && (
        <PostOfficePickup
          user={user}
          getNearby={getNearby}
          getAll={getAll}
          onChange={onChange}
        />
      )}
    </div>
  );
}