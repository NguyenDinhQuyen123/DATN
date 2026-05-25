"use client";

import Sidebar from "@/src/shared/components/layout/admin-sidebar";
import HeaderAdmin from "@/src/shared/components/layout/admin-header";
import { useSidebarStore } from "@/src/shared/store/sidebar-store";

type Props = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: Props) {
  const { admin } = useSidebarStore();
  const sidebarWidth = admin.isOpen ? admin.width : admin.collapsedWidth;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />

      <div
        className="flex flex-1 flex-col overflow-hidden transition-all duration-300"
        style={{ marginLeft: sidebarWidth }}
      >
        <HeaderAdmin />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}