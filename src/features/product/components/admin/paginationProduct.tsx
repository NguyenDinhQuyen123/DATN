"use client";

import Pagination from "@/src/components/admin/pagination";
import { PaginationMeta as ProductPagination} from "@/src/features/receiver-address/types/receiverAddress.type";

type Props = {
  pagination: ProductPagination;
  onPageChange: (page: number) => void;
};

export default function PaginationProduct({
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