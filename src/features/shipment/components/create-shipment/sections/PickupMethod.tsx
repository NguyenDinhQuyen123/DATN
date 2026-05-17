"use client";

import { useEffect, useMemo, useState, useRef, useCallback } from "react";

import { usePostOffice } from "@/src/features/post-office/hooks/usePostOffice";
import type { PostOffice } from "@/src/features/post-office/types/postOffice.type";

type Props = {
  latitude?: number;
  longitude?: number;

  onChange?: (data: {
    pickupProvince?: string;
    pickupWard?: string;
    pickupPostOffice?: PostOffice;
    pickupPostOfficeCode?: string; 
  }) => void;
};

export default function PickupMethod({
  latitude,
  longitude,
  onChange,
}: Props) {
  const { useGetNearby, useGetAll } = usePostOffice();

  const [selectedId, setSelectedId] = useState("");
  const onChangeRef = useRef(onChange);

  

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);


  const nearbyQuery = useGetNearby({
    latitude: latitude ?? 0,
    longitude: longitude ?? 0,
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
      : undefined
  );

  const postOffices: PostOffice[] = useMemo(() => {
    const nearbyData = nearbyQuery.data?.data ?? [];
    const allData = allQuery.data?.data ?? [];

    if (nearbyData.length > 0) return nearbyData;
    if (shouldFetchAll) return allData;

    return nearbyData;
  }, [nearbyQuery.data, allQuery.data, shouldFetchAll]);

  
  useEffect(() => {
    if (!postOffices.length) return;

    const first = postOffices[0];

    setSelectedId(first.id);

    onChangeRef.current?.({
      pickupProvince: first.province,
      pickupWard: first.address,
      pickupPostOffice: first,        
      pickupPostOfficeCode: first.code,
    });
  }, [postOffices]);

  const handleChange = useCallback(
    (id: string) => {
      setSelectedId(id);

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

  const loading = nearbyQuery.isLoading || allQuery.isLoading;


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