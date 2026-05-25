"use client";

import Pagination from "@/src/shared/components/ui/pagination";
import { PaginationMeta as ReceiverAddressPaginationType } from "../types/receiverAddress.type";

type Props = {
  pagination: ReceiverAddressPaginationType;
  onPageChange: (page: number) => void;
};

export default function ReceiverAddressPagination({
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