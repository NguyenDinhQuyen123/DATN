"use client";

import React from "react";

type Props = {
  currentPage: number;
  totalPages: number;

  onPageChange: (page: number) => void;

  hasNext?: boolean;
  hasPrevious?: boolean;
};

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  hasNext,
  hasPrevious,
}: Props) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handlePrev = () => {
    if (hasPrevious && currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (hasNext && currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex items-center justify-center gap-2 py-4">
      {/* PREV */}
      <button
        onClick={handlePrev}
        disabled={!hasPrevious}
        className="rounded-lg px-2 py-1 text-gray-500 hover:bg-red-100 disabled:opacity-40"
      >
        ‹
      </button>

      {/* PAGES */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`h-9 w-9 rounded-lg text-sm font-medium transition
            ${
              page === currentPage
                ? "bg-red-500 text-white shadow-sm"
                : "text-gray-600 hover:bg-red-50"
            }
          `}
        >
          {page}
        </button>
      ))}

      {/* NEXT */}
      <button
        onClick={handleNext}
        disabled={!hasNext}
        className="rounded-lg px-2 py-1 text-gray-500 hover:bg-red-100 disabled:opacity-40"
      >
        ›
      </button>
    </div>
  );
}