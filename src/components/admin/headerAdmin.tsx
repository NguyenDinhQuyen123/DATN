"use client";

import {
  Bell,
  UserCircle2,
  LogOut,
} from "lucide-react";

import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { useAuth } from "@/src/features/auth/auth-account/hooks/useAuth";

export default function HeaderAdmin() {
  const { data, isLoading } = useProfile();
  const profile = data;

  const { logout } = useAuth();

  return (
    <header className="h-20 bg-white/90 backdrop-blur-md border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-40">

      {/* LEFT */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Admin Dashboard
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Manage your system efficiently
        </p>
      </div>

      <div className="flex items-center gap-5">

        <button className="relative w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-100 hover:bg-gray-200 transition-all">
          <Bell size={20} className="text-gray-700" />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-white" />
        </button>

        <div className="flex items-center gap-3 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all rounded-2xl px-4 py-2">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                <UserCircle2 size={26} />
            </div>
        <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
            {isLoading ? "Loading..." : profile?.fullName || "Administrator"}
            </p>

            <p className="text-xs text-gray-500">
            {profile?.email || "admin@gmail.com"}
            </p>
        </div>

  
      </div>
        <button
            onClick={logout}
            className="ml-2 flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"
        >
            <LogOut size={16} />
            Đăng xuất
        </button>
        </div>
    </header>
  );
}