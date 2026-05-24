"use client";

import { useState } from "react";

import Sidebar from "@/src/shared/components/layout/admin-sidebar";
import HeaderAdmin from "@/src/shared/components/layout/admin-header";

type Props = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: Props) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <div className="flex flex-1 flex-col overflow-hidden transition-all duration-300">
        <HeaderAdmin />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}