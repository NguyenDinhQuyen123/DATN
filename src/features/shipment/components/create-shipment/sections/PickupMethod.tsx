"use client";

import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { PostOffice } from "../../../types/postOffice.type";
import { usePostOffice } from "../../../hooks/usePostOffice";

type Props = {
  senderLatitude?: number;
  senderLongitude?: number;

  onChange?: (data: {
    pickupType: PickupType;

    pickupProvince?: string;
    pickupWard?: string;

    pickupPostOffice?: PostOffice;
    pickupPostOfficeCode?: string;
  }) => void;
};

export default function PickupMethod({
  senderLatitude,
  senderLongitude,
  onChange,
}: Props) {
  const { data: user, isLoading } = useProfile();

  const onChangeRef = useRef(onChange);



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

  const allQuery = useGetAll(
    shouldFetchAll
      ? {
        page: 1,
        pageSize: 20,
      }
      : {},
  );

  const postOffices: PostOffice[] = useMemo(() => {
    const nearby = nearbyQuery.data?.data ?? [];
    const all = allQuery.data?.data ?? [];

    if (nearby.length > 0) return nearby;
    if (shouldFetchAll) return all;

    return [];
  }, [nearbyQuery.data, allQuery.data, shouldFetchAll]);


  useEffect(() => {
    if (!postOffices.length) return;

  const first = postOffices[0];
  if (!first || notifiedRef.current === first.id) return;

  notifiedRef.current = first.id;

    onChangeRef.current?.({
      pickupProvince: first.province,
      pickupWard: first.address,
      pickupPostOffice: first,
      pickupPostOfficeCode: first.code,
    });
  }, [postOffices]);

  const handleSelectOffice = useCallback(
    (id: string) => {
      setSelectedOfficeId(id);

      const po = postOffices.find((x) => x.id === id);
      if (!po) return;

      onChangeRef.current?.({
        pickupProvince: po.province,
        pickupWard: po.address,
        pickupPostOffice: po,
        pickupPostOfficeCode: po.code,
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

      {loading ? (
        <p className="text-sm text-gray-500">Đang tải bưu cục...</p>
      ) : (
          <select
          value={selectedId}
          onChange={(e) => handleChange(e.target.value)}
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
    </div>
  );
}