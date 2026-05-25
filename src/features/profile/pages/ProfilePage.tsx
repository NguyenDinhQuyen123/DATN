"use client";

import { useProfile } from "@/src/features/profile/hooks/useProfile";

export default function ProfilePage() {
  const { data: profile, isLoading, isError } = useProfile();

  if (isLoading) {
    return <div className="p-4">Loading profile...</div>;
  }

  if (isError || !profile) {
    return <div className="p-4 text-red-500">Failed to load profile</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-6">User Profile</h1>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <Info label="Full Name" value={profile.fullName} />
        <Info label="Email" value={profile.email} />
        <Info label="Phone" value={profile.phone} />
        <Info label="Customer Code" value={profile.customerCode} />
        <Info label="Customer Type" value={profile.customerType} />
        <Info label="Store Name" value={profile.storeName} />
        <Info label="Citizen ID" value={profile.citizenId} />
        <Info label="Date of Birth" value={profile.dateOfBirth?.slice(0, 10)} />
        <Info label="Nationality" value={profile.nationality} />
        <Info
          label="Address"
          value={`${profile.address} - ${profile.customerRegionWard}, ${profile.customerRegionProvince}`}
        />
        <Info label="Active" value={profile.isActive ? "Yes" : "No"} />
        <Info label="Language" value={profile.preferredLanguage} />
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value?: string }) {
  return (
    <div className="border p-3 rounded-md">
      <p className="text-gray-500 text-xs">{label}</p>
      <p className="font-medium">{value || "-"}</p>
    </div>
  );
}