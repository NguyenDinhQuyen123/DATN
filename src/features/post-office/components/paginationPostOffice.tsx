"use client";

import Pagination from "@/src/shared/components/ui/pagination";
import { Pagination as PostOfficePagination } from "../types/postOffice.type";

type Props = {
  pagination: PostOfficePagination;
  onPageChange: (page: number) => void;
};

export default function PaginationPostOffice({
  pagination,
  onPageChange,
}: Props) {
  return (
    <Pagination
      currentPage={pagination.currentPage}
      totalPages={pagination.totalPages}
      hasNext={pagination.hasNext}
      hasPrevious={pagination.hasPrevious}
      onPageChange={onPageChange}
    />
  );
}