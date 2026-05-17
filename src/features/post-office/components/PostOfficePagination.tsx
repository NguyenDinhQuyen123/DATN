"use client";

import Pagination from "@/src/shared/components/ui/pagination";
import { PostOfficePaginationType } from "../types/postOffice.type";

type Props = {
  pagination: PostOfficePaginationType;
  onPageChange: (page: number) => void;
};

export default function PostOfficePagination({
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