"use client";

import {
  useEffect,
  useMemo,
  useState,
  useRef,
  useCallback,
} from "react";

import { PostOffice } from "../../../types/postOffice.type";
import { usePostOffice } from "../../../hooks/usePostOffice";
import type { DropoffMethod } from "../../../types/shipment.type";
import { useProfile } from "@/src/features/profile/hooks/useProfile";

export type DropoffChangeData =
  | {
      dropoffMethod: "HOME_PICKUP";
      senderLatitude: number;
      senderLongitude: number;
    }
  | {
      dropoffMethod: "POST_OFFICE_DROPOFF";
      dropoffPostOfficeId: string;
      dropoffPostOffice: PostOffice;
      // Convenience alias — lat/lng của bưu cục, đặt tên sender để page dùng thống nhất
      senderLatitude: number;
      senderLongitude: number;
    };

type Props = {
  onChange?: (data: DropoffChangeData) => void;
};

export default function DropoffMethod({ onChange }: Props) {
  const { useGetAll, useGetNearby } = usePostOffice();
  const { data: profile } = useProfile();

  // Tọa độ người dùng (dùng để tìm bưu cục gần nhất + emit khi HOME_PICKUP)
  const profileLat = profile?.lat ?? 0;
  const profileLng = profile?.lng ?? 0;
  const hasCoords = profile?.lat != null && profile?.lng != null;

  const [dropoffMethod, setDropoffMethod] =
    useState<DropoffMethod>("POST_OFFICE_DROPOFF");
  const [selectedOfficeId, setSelectedOfficeId] = useState("");

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  // ── Fetch post offices ──────────────────────────────────────────────────
  const nearbyQuery = useGetNearby({
    latitude: profileLat,
    longitude: profileLng,
    page: 1,
    pageSize: 10,
  });

  const shouldFetchAll =
    !hasCoords ||
    nearbyQuery.isError ||
    (!nearbyQuery.isLoading &&
      (!nearbyQuery.data?.data || nearbyQuery.data.data.length === 0));

  const allQuery = useGetAll(
    shouldFetchAll ? { page: 1, pageSize: 20 } : {}
  );

  const postOffices: PostOffice[] = useMemo(() => {
    const nearby = nearbyQuery.data?.data ?? [];
    const all = allQuery.data?.data ?? [];
    if (nearby.length > 0) return nearby;
    if (shouldFetchAll) return all;
    return [];
  }, [nearbyQuery.data, allQuery.data, shouldFetchAll]);

  const loading = nearbyQuery.isLoading || allQuery.isLoading;

  // ── Helper: emit POST_OFFICE_DROPOFF với senderLat/Lng = lat/lng bưu cục ──
  const emitPostOffice = useCallback(
    (office: PostOffice) => {
      onChangeRef.current?.({
        dropoffMethod: "POST_OFFICE_DROPOFF",
        dropoffPostOfficeId: office.id,
        dropoffPostOffice: office,
        senderLatitude: office.latitude ?? 0,   
        senderLongitude: office.longitude ?? 0, 
      });
    },
    []
  );

  // ── Helper: emit HOME_PICKUP với senderLat/Lng = lat/lng từ profile ──────
const emitHomePickup = useCallback(() => {
  onChangeRef.current?.({
    dropoffMethod: "HOME_PICKUP",
    senderLatitude: profileLat,   
    senderLongitude: profileLng, 
  });
}, [profileLat, profileLng]); 
// ── Auto-select first office ─────────────────────────────────────────────
// ── Chỉ emit HOME_PICKUP khi method là HOME_PICKUP ────
useEffect(() => {
  if (dropoffMethod === "HOME_PICKUP") {
    emitHomePickup();
  }
}, [dropoffMethod, emitHomePickup]); // Loại bỏ hasCoords ở đây

// ── Chỉ emit HOME_PICKUP khi method là HOME_PICKUP và coords sẵn sàng ────
useEffect(() => {
  if (dropoffMethod === "HOME_PICKUP" && hasCoords) {
    emitHomePickup();
  }
  // ✅ thêm dropoffMethod vào deps để không fire khi đang ở POST_OFFICE
}, [dropoffMethod, hasCoords, emitHomePickup]);

// ── Method toggle ────────────────────────────────────────────────────────
const handleMethodChange = useCallback(
  (method: DropoffMethod) => {
    setDropoffMethod(method);

    if (method === "POST_OFFICE_DROPOFF") {
      // ✅ Fix chính: tìm office theo selectedOfficeId hiện tại
      // Nếu không có (vừa reset), fallback về first office trong list
      const office =
        postOffices.find((po) => po.id === selectedOfficeId) ??
        postOffices[0];

      if (office) {
        setSelectedOfficeId(office.id); // đảm bảo state đồng bộ
        emitPostOffice(office);
      }
    }

    if (method === "HOME_PICKUP") {
      setSelectedOfficeId("");
      emitHomePickup();
    }
  },
  [selectedOfficeId, postOffices, emitPostOffice, emitHomePickup]
);

  // ── Select office from dropdown ──────────────────────────────────────────
  const handleSelectOffice = useCallback(
    (id: string) => {
      setSelectedOfficeId(id);
      if (dropoffMethod !== "POST_OFFICE_DROPOFF") return;
      const office = postOffices.find((po) => po.id === id);
      if (office) emitPostOffice(office);
    },
    [dropoffMethod, postOffices, emitPostOffice]
  );

  // ── UI ───────────────────────────────────────────────────────────────────
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-4">
      <h2 className="font-semibold text-xl text-red-500">3. Lấy hàng</h2>

      <div className="flex gap-3">
        <button
          onClick={() => handleMethodChange("POST_OFFICE_DROPOFF")}
          className={`px-4 py-2 rounded-lg border ${
            dropoffMethod === "POST_OFFICE_DROPOFF"
              ? "bg-red-500 text-white"
              : ""
          }`}
        >
          Gửi tại bưu cục
        </button>

        <button
          onClick={() => handleMethodChange("HOME_PICKUP")}
          className={`px-4 py-2 rounded-lg border ${
            dropoffMethod === "HOME_PICKUP" ? "bg-red-500 text-white" : ""
          }`}
        >
          Lấy tại nhà
        </button>
      </div>

      {dropoffMethod === "POST_OFFICE_DROPOFF" && (
        <>
          {loading ? (
            <p>Đang tải...</p>
          ) : (
            <select
              value={selectedOfficeId}
              onChange={(e) => handleSelectOffice(e.target.value)}
              className="w-full p-2 border rounded"
            >
              {postOffices.map((po) => (
                <option key={po.id} value={po.id}>
                  {po.name} - {po.address}
                </option>
              ))}
            </select>
          )}
        </>
      )}

      {dropoffMethod === "HOME_PICKUP" && (
        <div className="text-sm text-gray-600 border rounded-lg p-3 bg-gray-50">
          {profile ? (
            <div className="space-y-1">
              <p className="text-gray-500">
                {profile.address} - {profile.customerRegionWard} -{" "}
                {profile.customerRegionProvince}
              </p>
            </div>
          ) : (
            <p className="text-yellow-600">
              Chưa có thông tin địa chỉ từ profile người dùng
            </p>
          )}
        </div>
      )}
    </div>
  );
}