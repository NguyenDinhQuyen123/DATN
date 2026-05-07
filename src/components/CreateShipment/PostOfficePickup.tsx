import { useEffect, useState } from "react";
import type { HomeOffice, PostOffice } from "@/src/types/postOffice";

type NearbyParams = {
  latitude: number;
  longitude: number;
  radiusKm: number;
  page: number;
  pageSize: number;
};

type GetAllParams = {
  page: number;
  pageSize: number;
};

type Props = {
  user: HomeOffice | null;

  getNearby: (params: NearbyParams) => Promise<PostOffice[]>;
  getAll: (params: GetAllParams) => Promise<PostOffice[]>;

  onChange?: (data: {
    pickupProvince?: string;
    pickupWard?: string;
  }) => void;
};

export default function PostOfficePickup({
  user,
  getNearby,
  getAll,
  onChange,
}: Props) {
  const [postOffices, setPostOffices] = useState<PostOffice[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<string>("");

  const getPORegion = (po: PostOffice) => ({
    province: po?.province || "",
    ward: po?.ward || "",
  });

  useEffect(() => {
    const fetchPostOffices = async () => {
      setLoading(true);

      let data: PostOffice[] = [];

      // 1. TRY NEARBY
      if (user?.latitude != null && user?.longitude != null) {
        const nearby = await getNearby({
          latitude: user.latitude,
          longitude: user.longitude,
          radiusKm: 10,
          page: 1,
          pageSize: 10,
        });

        data = nearby ?? [];
      }

      // 2. FALLBACK ALL
      if (data.length === 0) {
        const all = await getAll({
          page: 1,
          pageSize: 20,
        });
        console.log("All post offices:", all);
        data = all ?? [];
      }
      
      setPostOffices(data);

      // auto select first
      if (data[0]) {
        setSelectedId(data[0].id);

        const region = getPORegion(data[0]);

        onChange?.({
          pickupProvince: region.province,
          pickupWard: region.ward,
        });
      }

      setLoading(false);
    };

    fetchPostOffices();
  }, [user?.latitude, user?.longitude]);

  return (
    <div className="space-y-2">
      {loading ? (
        <p className="text-sm text-gray-500">Đang tải bưu cục...</p>
      ) : (
        <select
          value={selectedId}
          onChange={(e) => {
            const po = postOffices.find((p) => p.id === e.target.value);
            setSelectedId(e.target.value);

            if (po) {
              const region = getPORegion(po);

              onChange?.({
                pickupProvince: region.province,
                pickupWard: region.ward,
              });
            }
          }}
          className="w-full p-2 border rounded-md text-sm"
        >
          <option value="">Chọn bưu cục</option>

          {postOffices.map((po) => (
            <option key={po.id} value={po.id}>
              {po.name} - {po.address}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}