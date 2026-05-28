"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  Package,
  Menu,
  ChevronLeft,
  Settings,
  Truck,
  Building2,
  DollarSign,
} from "lucide-react";
import { useSidebarStore } from "@/src/shared/store/sidebar-store";

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    title: "Product Types",
    href: "/admin/product-types",
    icon: Package,
  },
  {
    title: "Post Offices",
    href: "/admin/post-offices",
    icon: Building2,
  },
  {
    title: "Shipments",
    href: "/admin/shipments",
    icon: Truck,
  },
  {
    title: "Payments",
    href: "/admin/payments",
    icon: DollarSign,
  },
  {
    title: "WMS Configs",
    href: "/admin/wms-configs",
    icon: Settings,
  }
];

export default function Sidebar() {
  const pathname = usePathname();
  const { admin, toggleAdmin } = useSidebarStore();

  return (
    <aside
      className={`
        fixed
        top-0
        left-0
        h-screen
        bg-[#0F172A]
        text-white
        transition-all
        duration-300
        z-50
        border-r
        border-blue-950
        shadow-xl
        ${admin.isOpen ? "w-64" : "w-20"}
      `}
    >
      {/* Header */}
      <div
        className="
          flex
          items-center
          justify-between
          p-4
          border-b
          border-slate-700
        "
      >
        {admin.isOpen && (
          <div>
            <h1 className="text-2xl font-roboto font-bold tracking-wide text-white">
              Admin Panel
            </h1>

            <p className="text-xs text-slate-400 mt-1">
              Admin System
            </p>
          </div>
        )}

        <button
          onClick={toggleAdmin}
          className="
            p-2
            rounded-xl
            bg-slate-800
            hover:bg-slate-700
            transition-all
          "
        >
          {admin.isOpen ? (
            <ChevronLeft size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </div>

      {/* Menu */}
      <nav className="mt-6 flex flex-col gap-2 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={`
                group
                flex
                items-center
                gap-3
                rounded-2xl
                px-4
                py-3
                transition-all
                duration-300
                ${
                  isActive
                    ? `
                      bg-red-500
                      text-white
                      shadow-lg
                    `
                    : `
                      text-slate-300
                      hover:bg-blue-900
                      hover:text-white
                    `
                }
              `}
            >
              <Icon
                size={22}
                className={`
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "text-white"
                      : "group-hover:scale-110"
                  }
                `}
              />

              {admin.isOpen && (
                <span className="whitespace-nowrap text-sm font-semibold">
                  {item.title}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {admin.isOpen && (
        <div
          className="
            absolute
            bottom-5
            left-4
            right-4
            bg-slate-800
            border
            border-slate-700
            rounded-2xl
            p-4
          "
        >
          <p className="text-sm font-semibold text-white">
            Logistics System
          </p>

          <p className="text-xs text-slate-400 mt-1">
            Version 1.0.0
          </p>
        </div>
      )}
    </aside>
  );
}