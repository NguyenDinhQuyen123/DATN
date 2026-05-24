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
import { useSidebarStore } from "@/src/shared/store/sidebar-store";

const menuItems = [
  { name: "TỔNG QUAN", icon: BarChart2, href: "/dashboard" },
  { name: "ĐƠN HÀNG", icon: Package, href: "/shipments" },
  { name: "HOÀN 1 PHẦN", icon: CornerUpLeft, href: "/main/refund" },
  { name: "SẢN PHẨM", icon: AlertTriangle, href: "/main/products" },
  { name: "DÒNG TIỀN", icon: DollarSign, href: "/main/finance" },
  { name: "CHAT", icon: MessageSquare, href: "/main/chat" },
  { name: "THIẾT LẬP", icon: Settings, href: "/settings" },
];

export default function DashboardSidebar() {
  const pathname = usePathname();
  const { dashboard, toggleDashboard } = useSidebarStore();
  const sidebarWidth = dashboard.isOpen ? dashboard.width : dashboard.collapsedWidth;

  return (
    <aside
      className={clsx(
        "fixed top-0 left-0 h-screen flex flex-col items-center py-2 shadow-md transition-all duration-300 z-50 bg-gray-200"
      )}
      style={{ width: sidebarWidth }}
    >
      <button
        onClick={toggleDashboard}
        className="mb-2 p-1 rounded-full bg-white shadow hover:bg-gray-100"
      >
        {dashboard.isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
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

            {dashboard.isOpen && (
              <span className="text-xs mt-1 text-center leading-tight">
                {item.name}
              </span>
            )}
          </Link>
        );
      })}
    </aside>
  );
}