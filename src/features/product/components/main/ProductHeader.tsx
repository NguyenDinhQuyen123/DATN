
"use client";

import { useState } from "react";

import {
  Plus,
  Upload,
} from "lucide-react";

import CreateProductModal from "./CreateProductModal";

export default function ProductHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">
         
        </h1>

        <div className="flex gap-3">
          {/* CREATE */}
          <button
            onClick={() => setOpen(true)}
            className="flex h-12 items-center gap-2 rounded-lg border border-green-500 px-5 text-green-600 transition hover:bg-green-50"
          >
            <Plus size={18} />
            Thêm sản phẩm
          </button>

          {/* IMPORT */}
          <button className="flex h-12 items-center gap-2 rounded-lg border border-blue-500 px-5 text-blue-600 transition hover:bg-blue-50">
            <Upload size={18} />
            Tạo sản phẩm hàng loạt
          </button>
        </div>
      </div>

      <CreateProductModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}