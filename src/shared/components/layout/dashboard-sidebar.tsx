"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";

import {
  LayoutDashboard,
  PackageCheck,
  ShoppingBag,
  Wallet,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  {
    name: "Tổng quan",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    name: "Đơn hàng",
    icon: PackageCheck,
    href: "/shipments",
  },
  {
    name: "Sản phẩm",
    icon: ShoppingBag,
    href: "/products",
  },
  {
    name: "Dòng tiền",
    icon: Wallet,
    href: "/cod",
  },
  {
    name: "Thanh toán",
    icon: CreditCard,
    href: "/payments",
  },
  {
    name: "Thiết lập",
    icon: Settings,
    href: "/settings",
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={clsx(
        "sticky top-0 flex h-screen flex-col border-r border-gray-100 bg-white shadow-sm transition-all duration-300",
        collapsed ? "w-[70px]" : "w-[110px]"
      )}
     
    >
      {/* HEADER */}
      <div className="flex h-[70px] items-center justify-between border-b border-gray-100 px-3">
        {!collapsed && (
          <h1 className="text-base font-bold text-red-600">
            Panel
          </h1>
        )}

        <button
          onClick={() =>
            setCollapsed(!collapsed)
          }
          className="flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 transition hover:bg-gray-100"
        >
          {collapsed ? (
            <ChevronRight size={14} />
          ) : (
            <ChevronLeft size={14} />
          )}
        </button>
      </div>

      {/* MENU */}
      <div className="flex-1 px-2 py-3">
        <div className="grid grid-cols-1 gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== "/" &&
                pathname.startsWith(
                  item.href
                ));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "group flex flex-col items-center justify-center rounded-2xl border transition-all duration-200",
                  collapsed
                    ? "h-[60px] px-2"
                    : "h-[82px] px-2",
                  isActive
                    ? "border-red-600 bg-red-600 text-white shadow-md"
                    : "border-gray-100 bg-white text-gray-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                )}
              >
                <Icon
                  size={
                    collapsed ? 16 : 20
                  }
                  className={clsx(
                    "transition-all duration-200",
                    isActive
                      ? "text-white"
                      : "text-gray-500 group-hover:text-red-600"
                  )}
                />

                {!collapsed && (
                  <span className="mt-2 text-[11px] font-medium">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}