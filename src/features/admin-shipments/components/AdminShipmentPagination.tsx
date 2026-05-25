import Pagination from "@/src/shared/components/ui/pagination";
import { Pagination as PaginationType } from "../types/shipment.type";

type Props = {
  pagination: PaginationType;
  onPageChange: (page: number) => void;
};

export default function AdminShipmentPagination({ pagination, onPageChange }: Props) {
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