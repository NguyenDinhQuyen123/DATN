import Pagination from "@/src/shared/components/ui/pagination";
import { PaginationMeta } from "../types/user.type";

type Props = {
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
};

export default function AdminUserPagination({ pagination, onPageChange }: Props) {
  return (
    <Pagination
      currentPage={pagination.page}
      totalPages={pagination.totalPages}
      hasNext={pagination.hasNext}
      hasPrevious={pagination.hasPrevious}
      onPageChange={onPageChange}
    />
  );
}