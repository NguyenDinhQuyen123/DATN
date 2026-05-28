"use client";
import Footer from "@/src/shared/components/layout/footer";
import Header from "@/src/shared/components/layout/header";
import Sidebar from "@/src/shared/components/layout/dashboard-sidebar";
import { useSidebarStore } from "@/src/shared/store/sidebar-store";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { dashboard } = useSidebarStore();
  const sidebarWidth = dashboard.isOpen ? dashboard.width : dashboard.collapsedWidth;

  return (
    <div className="min-h-screen ">
      <Header />

      <div className="flex">
        <aside className="hidden md:block">
          <Sidebar />
        </aside>
        {/* CONTENT */}
        <main className="flex-1 min-h-[calc(100vh-64px)] p-4 md:p-6 lg:p-8">
          <div className="rounded-2xl bg-white shadow-sm  p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}