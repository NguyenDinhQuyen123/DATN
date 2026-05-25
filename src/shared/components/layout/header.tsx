"use client";

import Link from "next/link";
import { useAuth } from "@/src/shared/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { Bell } from "lucide-react";

export default function Header() {
  const { user, logout } = useAuth();
  const { data: profile } = useProfile();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const router = useRouter();

  const isLoggedIn = !!user && isMounted;

  const displayName = isMounted
    ? (profile?.fullName || user?.fullName || user?.email || "Người dùng")
    : "Người dùng";
  const displayEmail = isMounted ? (profile?.email || user?.email || "") : "";

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setIsLoggingOut(false);
      router.replace("/login");
    }
  };

  return (
    <header className="w-full bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">

          {isLoggedIn ? (
            <>
              <Link href="/dashboard" className="text-red-500 border-b-2 border-red-500 pb-1">
                TỔNG QUAN
              </Link>
              <Link href="/shipments">ĐƠN HÀNG</Link>
              <Link href="/returns">HOÀN 1 PHẦN</Link>
              <Link href="/products">SẢN PHẨM</Link>
              <Link href="/finance">DÒNG TIỀN</Link>
            </>
          ) : (
            <>
              <Link href="/dashboard" className="hover:text-red-500">
                Trang chủ
              </Link>
              <Link href="#">Giới thiệu</Link>
              <Link href="#">Tra cứu</Link>
              <Link href="#">Dịch vụ</Link>
              <Link href="#">Blog</Link>
            </>
          )}

        </nav>

        <div className="flex items-center gap-4">

          {/* CREATE ORDER */}
          <Link
            href={isLoggedIn ? "/create-shipment" : "/login"}
            className="border border-red-500 text-red-500 px-4 py-1 rounded-md text-sm font-semibold hover:bg-red-50 transition" >            
            <span className="text-lg"> + </span> Tạo đơn
          </Link>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">

              {/* Notification */}
              <div className="relative">
                <Bell size={20} className="text-gray-600" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
                  1
                </span>
              </div>

              {/* Avatar + Info */}
              <div className="flex items-center gap-2 cursor-pointer">

                {/* <img
                  src="/avatar.png"
                  alt="avatar"
                  className="w-8 h-8 rounded-full border"
                /> */}

                <div className="text-sm">
                  <div className="font-semibold text-gray-700">
                    {user?.fullName ?? user?.email}
                  </div>
                  <div className="text-red-500 text-xs">
                    Thành viên mới
                  </div>
                </div>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="text-sm px-3 py-2 rounded-md border hover:bg-gray-100"
              >
                {isLoggingOut ? "Đang đăng xuất..." : "Đăng xuất"}
              </button>

            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              Đăng nhập / Đăng ký
            </Link>
          )}

        </div>
      </div>
    </header>
  );
}