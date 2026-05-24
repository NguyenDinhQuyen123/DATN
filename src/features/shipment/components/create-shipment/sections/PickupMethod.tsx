"use client";

import { useEffect, useMemo, useRef, useCallback, useState } from "react";

import { useProfile } from "@/src/features/profile/hooks/useProfile";
import {
  useNearbyPostOffices,
  usePostOffices,
} from "../../../../post-office/hooks/usePostOffice";

import type { PostOffice } from "@/src/features/post-office/types/postOffice.type";

type PickupType = "HOME" | "OFFICE";

type Props = {
  senderLatitude?: number;
  senderLongitude?: number;

  onChange?: (data: {
    pickupType: PickupType;

    pickupProvince?: string;
    pickupWard?: string;

    pickupPostOffice?: PostOffice;
    pickupPostOfficeCode?: string;

    senderLatitude: number | null;
    senderLongitude: number | null;
  }) => void;
};

export default function PickupMethod({
  senderLatitude,
  senderLongitude,
  onChange,
}: Props) {
  const { data: user, isLoading } = useProfile();

  const onChangeRef = useRef(onChange);
  const notifiedRef = useRef<string>("");

  const [pickupType, setPickupType] = useState<PickupType>("HOME");
  const [selectedOfficeId, setSelectedOfficeId] = useState<string>("");

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  // =========================
  // HOME DATA (USER)
  // =========================
  const homeData = useMemo(() => {
    if (!user) return null;

    return {
      senderLatitude: user.lat ?? null,
      senderLongitude: user.lng ?? null,
      pickupProvince: user.customerRegionProvince,
      pickupWard: user.customerRegionWard,
    };
  }, [user]);

  // notify HOME khi chọn HOME
  useEffect(() => {
    if (pickupType !== "HOME" || !homeData) return;

    onChangeRef.current?.({
      pickupType: "HOME",
      senderLatitude: homeData.senderLatitude,
      senderLongitude: homeData.senderLongitude,
      pickupProvince: homeData.pickupProvince,
      pickupWard: homeData.pickupWard,
    });
  }, [pickupType, homeData]);

  // =========================
  // OFFICE DATA
  // =========================
  const nearbyQuery = useNearbyPostOffices({
    latitude: senderLatitude ?? 0,
    longitude: senderLongitude ?? 0,
    radiusKm: 10,
    page: 1,
    pageSize: 10,
  });

  const shouldFetchAll =
    nearbyQuery.isError ||
    (!nearbyQuery.isLoading &&
      (!nearbyQuery.data?.data || nearbyQuery.data.data.length === 0));

  const allQuery = usePostOffices(
    shouldFetchAll ? { page: 1, pageSize: 20 } : undefined
  );

  const postOffices: PostOffice[] = useMemo(() => {
    const nearby = nearbyQuery.data?.data ?? [];
    const all = allQuery.data?.data ?? [];

    if (nearby.length > 0) return nearby;
    if (shouldFetchAll) return all;

    return [];
  }, [nearbyQuery.data, allQuery.data, shouldFetchAll]);

  const resolvedOfficeId =
    selectedOfficeId || postOffices[0]?.id || "";

  const loading = nearbyQuery.isLoading || allQuery.isLoading || isLoading;

  // auto select first office
useEffect(() => {
  if (pickupType !== "OFFICE") return;

  const first = postOffices[0];
  if (!first || notifiedRef.current === first.id) return;

  notifiedRef.current = first.id;

  onChangeRef.current?.({
    pickupType: "OFFICE",
    pickupProvince: first.province,
    pickupWard: first.address,
    pickupPostOffice: first,
    pickupPostOfficeCode: first.code,
    senderLatitude: first.latitude,
    senderLongitude: first.longitude,
  });
}, [pickupType, postOffices]);

  const handleSelectOffice = useCallback(
    (id: string) => {
      setSelectedOfficeId(id);

      const po = postOffices.find((x) => x.id === id);
      if (!po) return;

      onChangeRef.current?.({
        pickupType: "OFFICE",
        pickupProvince: po.province,
        pickupWard: po.address,
        pickupPostOffice: po,
        pickupPostOfficeCode: po.code,
        senderLatitude: po.latitude,
        senderLongitude: po.longitude,
      });
    },
    [postOffices]
  );

  // =========================
  // UI
  // =========================
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-4">
      <h2 className="font-semibold text-xl text-red-500">
        3. Lấy hàng
      </h2>

      {/* SWITCH TYPE */}
      <div className="flex gap-3">
        <button
          onClick={() => setPickupType("HOME")}
          className={`px-3 py-1 rounded-md border text-sm ${
            pickupType === "HOME"
              ? "bg-red-500 text-white"
              : ""
          }`}
        >
          Tại nhà
        </button>

        <button
          onClick={() => setPickupType("OFFICE")}
          className={`px-3 py-1 rounded-md border text-sm ${
            pickupType === "OFFICE"
              ? "bg-red-500 text-white"
              : ""
          }`}
        >
          Bưu cục
        </button>
      </div>

      {/* HOME */}
      {pickupType === "HOME" && (
        <div className="border rounded-lg p-3 text-sm space-y-1">
          {isLoading ? (
            <p className="text-gray-400">
              Đang tải thông tin người gửi...
            </p>
          ) : !user ? (
            <p className="text-gray-400">
              Không tìm thấy thông tin địa chỉ
            </p>
          ) : (
            <>
              <p className="font-medium text-gray-700">
                {user.address || "Chưa có địa chỉ"} ,{user.customerRegionWard},{" "}
                {user.customerRegionProvince}
              </p>
             
            </>
          )}
        </div>
      )}

      {/* OFFICE */}
      {pickupType === "OFFICE" && (
        <>
          {loading ? (
            <p className="text-sm text-gray-500">
              Đang tải bưu cục...
            </p>
          ) : (
            <select
              value={resolvedOfficeId}
              onChange={(e) =>
                handleSelectOffice(e.target.value)
              }
              className="w-full p-2 border rounded-md text-sm"
            >
              <option value="">Chọn bưu cục</option>
              {postOffices.map((po) => (
                <option key={po.id} value={po.id}>
                  {po.name} - {po.address} - {po.code}
                </option>
              ))}
            </select>
          )}
        </>
      )}
    </div>
  );
}