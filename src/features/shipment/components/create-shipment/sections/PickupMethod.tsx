"use client";

import {
  useEffect,
  useMemo,
  useState,
  useRef,
  useCallback,
} from "react";
import { PostOffice } from "../../../types/postOffice.type";
import { useProfile } from "../../../hooks/useProfile";
import { usePostOffice } from "../../../hooks/usePostOffice";
import { PickupType } from "../../../types/shipment.type";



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
  const { data: user } = useProfile();

  const { useGetAll, useGetNearby } = usePostOffice();

  const [pickupType, setPickupType] =
    useState<PickupType>("POST_OFFICE_DROPOFF");

  const [selectedOfficeId, setSelectedOfficeId] =
    useState("");

  const notifiedRef = useRef<string | null>(null);

  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  // =========================
  // HOME DATA
  // =========================
  const homeData = useMemo(() => {
    if (!user) return null;

    return {
      pickupProvince: user.customerRegionProvince,
      pickupWard: user.customerRegionWard,
    };
  }, [user]);

  // =========================
  // FETCH POST OFFICE
  // =========================
  const nearbyQuery = useGetNearby({
    latitude: senderLatitude ?? 0,
    longitude: senderLongitude ?? 0,
    page: 1,
    pageSize: 10,
  });

  const shouldFetchAll =
    nearbyQuery.isError ||
    (!nearbyQuery.isLoading &&
      (!nearbyQuery.data?.data ||
        nearbyQuery.data.data.length === 0));

  const allQuery = useGetAll(
    shouldFetchAll
      ? {
          page: 1,
          pageSize: 20,
        }
      : {}
  );

  const postOffices: PostOffice[] = useMemo(() => {
    const nearby = nearbyQuery.data?.data ?? [];
    const all = allQuery.data?.data ?? [];

    if (nearby.length > 0) return nearby;
    if (shouldFetchAll) return all;

    return [];
  }, [nearbyQuery.data, allQuery.data, shouldFetchAll]);

  const loading =
    nearbyQuery.isLoading || allQuery.isLoading;

  // =========================
  // AUTO SELECT FIRST OFFICE
  // =========================
  useEffect(() => {
    if (!postOffices.length) return;

    const first = postOffices[0];

    if (!first) return;

    if (notifiedRef.current === first.id) return;

    notifiedRef.current = first.id;

    setSelectedOfficeId(first.id);

    onChangeRef.current?.({
      pickupType: "POST_OFFICE_DROPOFF",

      pickupProvince: first.province,
      pickupWard: first.address,

      pickupPostOffice: first,
      pickupPostOfficeCode: first.code,
    });
  }, [postOffices]);

  // =========================
  // HOME PICKUP
  // =========================
  useEffect(() => {
    if (pickupType !== "HOME_PICKUP") return;

    if (!homeData) return;

    onChangeRef.current?.({
      pickupType: "HOME_PICKUP",

      pickupProvince: homeData.pickupProvince,
      pickupWard: homeData.pickupWard,
    });
  }, [pickupType, homeData]);

  // =========================
  // SELECT OFFICE
  // =========================
  const handleSelectOffice = useCallback(
    (id: string) => {
      setSelectedOfficeId(id);

      const po = postOffices.find(
        (x) => x.id === id
      );

      if (!po) return;

      onChangeRef.current?.({
        pickupType: "POST_OFFICE_DROPOFF",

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

      {/* PICKUP TYPE */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() =>
            setPickupType("POST_OFFICE_DROPOFF")
          }
          className={`px-4 py-2 rounded-lg border ${
            pickupType === "POST_OFFICE_DROPOFF"
              ? "bg-red-500 text-white"
              : "bg-white"
          }`}
        >
          Gửi tại bưu cục
        </button>

        <button
          type="button"
          onClick={() =>
            setPickupType("HOME_PICKUP")
          }
          className={`px-4 py-2 rounded-lg border ${
            pickupType === "HOME_PICKUP"
              ? "bg-red-500 text-white"
              : "bg-white"
          }`}
        >
          Lấy tại nhà
        </button>
      </div>

      {/* POST OFFICE */}
      {pickupType === "POST_OFFICE_DROPOFF" && (
        <>
          {loading ? (
            <p className="text-sm text-gray-500">
              Đang tải bưu cục...
            </p>
          ) : (
            <select
              value={selectedOfficeId}
              onChange={(e) =>
                handleSelectOffice(
                  e.target.value
                )
              }
              className="w-full p-2 border rounded-md text-sm"
            >
              <option value="">
                Chọn bưu cục
              </option>

              {postOffices.map((po) => (
                <option
                  key={po.id}
                  value={po.id}
                >
                  {po.name} - {po.address} -{" "}
                  {po.code}
                </option>
              ))}
            </select>
          )}
        </>
      )}

      {/* HOME */}
      {pickupType === "HOME_PICKUP" && (
        <div className="text-sm text-gray-600 border rounded-lg p-3 bg-gray-50">
          <p>
            Tỉnh:{" "}
            {homeData?.pickupProvince ||
              "Chưa có"}
          </p>

          <p>
            Phường:{" "}
            {homeData?.pickupWard ||
              "Chưa có"}
          </p>
        </div>
      )}
    </div>
  );
}