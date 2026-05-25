"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Loader2, LogOut, UserCircle2 } from "lucide-react";

import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { useAuth } from "@/src/shared/hooks/use-auth";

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
      router.replace("/login");
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setIsLoggingOut(false);
      router.replace("/login");
      router.replace("/login");
    }
  };

  if (!mounted) {
    return (
      <header className="w-full border-b bg-white shadow-sm h-[64px]" />
    );
  }

  return (
    <header className="w-full border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">

        {/* LOGO */}
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-sm font-bold text-white shadow-sm">
            W
          </div>
          <h1 className="text-lg font-bold tracking-wide text-red-700">
            WMS
          </h1>
        </div>

        {/* MENU */}
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard" className="border-b-2 border-red-500 pb-1 text-red-500">
                TỔNG QUAN
              </Link>
              <Link href="/shipments" className="transition hover:text-red-500">
                ĐƠN HÀNG
              </Link>
              <Link href="/products" className="transition hover:text-red-500">
                SẢN PHẨM
              </Link>
              <Link href="/cod" className="transition hover:text-red-500">
                DÒNG TIỀN
              </Link>
            </>
          ) : (
            <>
              <Link href="/" className="transition hover:text-red-500">Trang chủ</Link>
              <Link href="/about" className="transition hover:text-red-500">Giới thiệu</Link>
              <Link href="/tracking" className="transition hover:text-red-500">Tra cứu</Link>
              <Link href="/service" className="transition hover:text-red-500">Dịch vụ</Link>
              <Link href="#" className="transition hover:text-red-500">Blog</Link>
            </>
          )}
        </nav>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* CREATE ORDER */}
          <Link
            href={isLoggedIn ? "/create-shipment" : "/login"}
            className="border border-red-500 text-red-500 px-4 py-1 rounded-md text-sm font-semibold hover:bg-red-50 transition" >
            <span className="text-lg"> + </span> Tạo đơn
          </Link>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">

              {/* USER INFO */}
              <Link
                href="/profile"
                className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-gray-100 transition"
              >
                <UserCircle2 size={34} className="text-gray-500" />

                <div className="text-sm leading-tight">
                  <div className="font-semibold text-gray-700">
                    {displayName}
                  </div>
                  <div className="text-xs text-gray-500">
                    {displayEmail}
                  </div>
                </div>
              </Link>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="
                  inline-flex items-center gap-2
                  rounded-2xl bg-blue-500 px-4 py-2.5
                  text-sm font-semibold text-white
                  shadow-sm
                  transition-all duration-200
                  hover:bg-blue-600 hover:shadow-md
                  active:scale-[0.98]
                  disabled:cursor-not-allowed
                  disabled:opacity-70
                "
              >
                {isLoggingOut ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Đang đăng xuất...
                  </>
                ) : (
                  <>
                    <LogOut size={16} />
                    Đăng xuất
                  </>
                )}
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