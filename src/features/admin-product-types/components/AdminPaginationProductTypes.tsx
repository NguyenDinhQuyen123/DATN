"use client";

import Pagination from "@/src/shared/components/ui/pagination";
import { Pagination as PaginationType } from "../types/productType.type";

type Props = {
  pagination: PaginationType;
  onPageChange: (page: number) => void;
};

<<<<<<<< HEAD:src/features/admin-product-types/components/AdminPaginationProductTypes.tsx
export default function AdminPaginationProductTypes({
========
export default function ProductTypePagination({
>>>>>>>> aaccd1ab821c4a3d339d9f0ddf9c7883f1bcd785:src/features/admin-product-types/components/ProductTypePagination.tsx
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