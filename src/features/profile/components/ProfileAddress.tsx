import { MapPin } from "lucide-react";

interface Profile {
  address?: string;
  customerRegionWard?: string;
  customerRegionProvince?: string;
}

interface ProfileAddressProps {
  profile: Profile;
}

export default function ProfileAddress({
  profile,
}: ProfileAddressProps) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-blue-100 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Địa chỉ chi tiết
      </h2>

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
          <MapPin size={20} />
        </div>

        <div>
          <p className="text-sm text-gray-500 mb-1">
            Địa chỉ
          </p>

          <p className="font-medium text-gray-900 leading-7">
            {profile.address || "-"}

            {profile.customerRegionWard
              ? `, ${profile.customerRegionWard}`
              : ""}

            {profile.customerRegionProvince
              ? `, ${profile.customerRegionProvince}`
              : ""}
          </p>
        </div>
      </div>
    </div>
  );
}