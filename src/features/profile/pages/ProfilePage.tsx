"use client";

import { useProfile } from "@/src/features/profile/hooks/useProfile";
import ProfileHeader from "../components/ProfileHeader";
import ProfileSection from "../components/ProfileSection";
import ProfileInfoItem from "../components/ProfileInfoItem";
import ProfileAddress from "../components/ProfileAddress";
import ProfileLoading from "../components/ProfileLoading";
import ProfileError from "../components/ProfileError";

import {
  Mail,
  Phone,
  User,
  ShieldCheck,
  Calendar,
  Globe,
  Building2,
  Users,
  Clock3,
  IdCard,
} from "lucide-react";

export default function ProfilePage() {
  const { data: profile, isLoading, isError } = useProfile();

  if (isLoading) return <ProfileLoading />;
  if (isError || !profile) return <ProfileError />;

  return (
    <div className="min-h-screen bg-[#f4f7fb] p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* CHỈ DÙNG SERVER STATE */}
        <ProfileHeader profile={profile} />

        <ProfileSection title="Thông tin cá nhân">
          <ProfileInfoItem icon={<User size={18} />} label="Họ và tên" value={profile.fullName} />
          <ProfileInfoItem icon={<Mail size={18} />} label="Email" value={profile.email} />
          <ProfileInfoItem icon={<Phone size={18} />} label="Số điện thoại" value={profile.phone} />
          <ProfileInfoItem icon={<Calendar size={18} />} label="Địa chỉ" value={profile.address} />
          <ProfileInfoItem icon={<Globe size={18} />} label="Tỉnh" value={profile.customerRegionProvince} />
          <ProfileInfoItem icon={<IdCard size={18} />} label="Phường" value={profile.customerRegionWard} />
        </ProfileSection>

        <ProfileSection title="Thông tin tài khoản">
          <ProfileInfoItem icon={<ShieldCheck size={18} />} label="Vai trò" value={Array.isArray(profile.roles) ? profile.roles.join(", ") : profile.roles} />
          <ProfileInfoItem icon={<Building2 size={18} />} label="Tên cửa hàng" value={profile.storeName} />
          <ProfileInfoItem icon={<Clock3 size={18} />} label="Ngày tạo" value={profile.createdAt ? new Date(profile.createdAt).toLocaleString() : "-"} />
        </ProfileSection>

        <ProfileAddress profile={profile} />
      </div>
    </div>
  );
}