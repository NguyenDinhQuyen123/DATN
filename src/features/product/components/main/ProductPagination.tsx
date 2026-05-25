// src/features/product/components/ProductPagination.tsx

"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type Props = {
  currentPage: number;
  totalPages: number;
  pageSize: number;

  onPageChange: (page: number) => void;

  onPageSizeChange: (
    pageSize: number
  ) => void;
};

export default function ProductPagination({
  currentPage,
  totalPages,
  // pageSize,
  onPageChange,
  // onPageSizeChange,
}: Props) {
  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  return (
    <div className="flex items-center justify-center">
     
      {/* <select
        value={pageSize}
        onChange={(e) =>
          onPageSizeChange(
            Number(e.target.value)
          )
        }
        className="h-11 rounded-lg border border-gray-300 px-4"
      >
        <option value={10}>10</option>

        <option value={20}>20</option>

        <option value={50}>50</option>
      </select> */}

      {/* PAGINATION */}
      <div className="flex items-center gap-3 ">
        <button
          disabled={currentPage === 1}
          onClick={() =>
            onPageChange(currentPage - 1)
          }
          className="flex h-10 w-10 items-center justify-center rounded-full border disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft size={18} />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() =>
              onPageChange(page)
            }
            className={`flex h-10 w-10 items-center justify-center rounded-full ${
              currentPage === page
                ? "bg-red-500 text-white"
                : "border"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          disabled={
            currentPage === totalPages
          }
          onClick={() =>
            onPageChange(currentPage + 1)
          }
          className="flex h-10 w-10 items-center justify-center rounded-full border disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}