"use client";

import Pagination from "@/src/shared/components/ui/pagination";
import { Pagination as UserPagination } from "../types/user.type";

type Props = {
  pagination: UserPagination;
  onPageChange: (page: number) => void;
};

export default function PaginationUser({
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