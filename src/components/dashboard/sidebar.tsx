"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart2,
  Package,
  CornerUpLeft,
  AlertTriangle,
  DollarSign,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import clsx from "clsx";
import { useState } from "react";

const menuItems = [
  { name: "TỔNG QUAN", icon: BarChart2, href: "/main/dashboard" },
  { name: "ĐƠN HÀNG", icon: Package, href: "/main/shipments" },
  { name: "HOÀN 1 PHẦN", icon: CornerUpLeft, href: "/main/refund" },
  { name: "SẢN PHẨM", icon: AlertTriangle, href: "/main/products" },
  { name: "DÒNG TIỀN", icon: DollarSign, href: "/main/finance" },
  { name: "Chat", icon: MessageSquare, href: "/main/chat" },
  { name: "THIẾT LẬP", icon: Settings, href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={clsx(
        "h-screen bg-gray-200 flex flex-col items-center py-2 shadow-md transition-all duration-300",
        collapsed ? "w-[60px]" : "w-[90px]"
      )}
    >
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mb-2 p-1 rounded-full bg-white shadow hover:bg-gray-100"
      >
        {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
      </button>

      {/* Menu */}
      {menuItems.map((item, index) => {
        const Icon = item.icon;

        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));

        return (
          <Link
            key={index}
            href={item.href}
            className={clsx(
              "w-full flex flex-col items-center justify-center py-4 cursor-pointer transition-all",
              isActive
                ? "bg-red-600 text-white"
                : "text-red-600 hover:bg-red-100"
            )}
          >
            <Icon size={24} />

            {/* Ẩn text khi collapse */}
            {!collapsed && (
              <span className="text-xs mt-1 text-center leading-tight">
                {item.name}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}