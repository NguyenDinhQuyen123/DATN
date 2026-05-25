"use client";

import DashboardSidebar from "@/src/shared/components/layout/dashboard-sidebar";
import { useSidebarStore } from "@/src/shared/store/sidebar-store";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { dashboard } = useSidebarStore();
  const sidebarWidth = dashboard.isOpen ? dashboard.width : dashboard.collapsedWidth;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <DashboardSidebar />
      <div
        className="flex flex-1 flex-col overflow-hidden transition-all duration-300"
        style={{ marginLeft: sidebarWidth }}
      >
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}