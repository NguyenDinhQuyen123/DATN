"use client";

import { ShieldCheck, BadgeCheck, Edit } from "lucide-react";
import { useState } from "react";

import ProfileBadge from "../components/ProfileBadge";
import EditProfileModal from "./EditProfileModal";
import { EditProfile, FullProfile } from "../types/profile.type";
import { useUpdateProfile } from "../hooks/useProfile";

interface ProfileHeaderProps {
  profile: FullProfile;
}

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  const [openEdit, setOpenEdit] = useState(false);


  const updateProfile = useUpdateProfile();

 const handleSave = (data: EditProfile) => {
  if (!profile.id) return;

  updateProfile.mutate(
    {
      id: profile.id,
      data,
    },
    {
      onSuccess: () => {
        setOpenEdit(false);
      },
    }
  );
};


  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden relative">
      {/* COVER */}
      <div className="h-32 bg-gradient-to-r from-red-600 to-red-500" />

      {/* EDIT BUTTON */}
      <button
        onClick={() => setOpenEdit(true)}
        className="absolute top-4 right-4 bg-white/90 hover:bg-white px-4 py-2 rounded-full shadow flex items-center gap-2 text-sm font-medium"
      >
        <Edit size={16} />
        Cập nhật thông tin
      </button>

      <div className="px-8 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col lg:flex-row lg:items-end gap-5 -mt-14">

            {/* AVATAR */}
            <div className="w-28 h-28 rounded-3xl border-4 border-white bg-red-500 shadow-xl flex items-center justify-center text-4xl font-bold text-white">
              {profile.fullName?.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="pt-4 lg:pt-0">
              <h1 className="text-3xl font-bold text-white">
                {profile.fullName || "Unknown User"}
              </h1>

              <p className="text-white mt-1 text-sm">
                {profile.email || "No email"}
              </p>

              {/* BADGES */}
              <div className="flex flex-wrap gap-3 mt-5">
                <ProfileBadge
                  icon={<ShieldCheck size={14} />}
                  text={
                    Array.isArray(profile.roles)
                      ? profile.roles.join(", ")
                      : profile.roles || "User"
                  }
                />

                <div
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${
                    profile.isActive
                      ? "bg-green-50 text-green-700 border-green-200"
                      : "bg-red-50 text-red-700 border-red-200"
                  }`}
                >
                  <BadgeCheck size={14} />
                  {profile.isActive ? "Active" : "Inactive"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <EditProfileModal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        profile={profile}
        onSave={handleSave}
      />
    </div>
  );
}