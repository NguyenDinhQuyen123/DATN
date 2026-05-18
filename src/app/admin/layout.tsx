"use client";

import { useState } from "react";

import Sidebar from "@/src/shared/components/layout/admin-sidebar";
import HeaderAdmin from "@/src/shared/components/layout/admin-header";

type Props = {
  children: React.ReactNode;
};

export default function AdminLayout({
  children,
}: Props) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

    <div
        className={`
          transition-all
          duration-300
          ${isOpen ? "ml-64" : "ml-20"}
        `}
      >
        <HeaderAdmin />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}