"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/shared/components/ui/table";
import { Badge } from "@/src/shared/components/ui/badge";
import { Button } from "@/src/shared/components/ui/button";
import { paymentService } from "@/src/features/admin-payments/services/payment.service";
import type { PaymentRecord, PaymentSearchParams } from "@/src/features/admin-payments/types/payment.types";

interface PaymentRecordsTableProps {
  params?: PaymentSearchParams;
  showDriverColumn?: boolean;
  showActions?: boolean;
  onViewDetails?: (record: PaymentRecord) => void;
}

export default function PaymentRecordsTable({
  params = {},
  showDriverColumn = false,
  showActions = false,
  onViewDetails,
}: PaymentRecordsTableProps) {
  const [records, setRecords] = useState<PaymentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const pageSize = 20;

  useEffect(() => {
    const fetchRecords = async () => {
      setIsLoading(true);
      try {
        const response = await paymentService.getAllPaymentRecords({
          ...params,
          page,
          pageSize,
        });

        if (response.data) {
          setRecords(response.data || []);
          setTotalCount(response.pagination?.totalCount || 0);
          setTotalPages(
            Math.ceil((response.pagination?.totalCount || 0) / pageSize) || 1
          );
        }
      } catch (error) {
        console.error("Failed to fetch payment records:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRecords();
  }, [params, page]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("vi-VN").format(value) + " đ";

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getPaymentTypeBadge = (type: string) => {
    switch (type) {
      case "SHIPPING_FEE":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Phí vận chuyển
          </Badge>
        );
      case "COD":
        return (
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            COD
          </Badge>
        );
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getRemittanceBadge = (isRemitted: boolean) => {
    if (isRemitted) {
      return (
        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
          Đã nộp
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
        Chưa nộp
      </Badge>
    );
  };

  if (isLoading && records.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-200 rounded"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="font-semibold">Mã vận đơn</TableHead>
              {showDriverColumn && <TableHead className="font-semibold">Tài xế</TableHead>}
              <TableHead className="font-semibold">Loại thanh toán</TableHead>
              <TableHead className="font-semibold text-right">Số tiền mong đợi</TableHead>
              <TableHead className="font-semibold text-right">Số tiền đã thu</TableHead>
              <TableHead className="font-semibold">Người thanh toán</TableHead>
              <TableHead className="font-semibold">Trạng thái nộp tiền</TableHead>
              <TableHead className="font-semibold">Thời gian thu</TableHead>
              {showActions && <TableHead className="font-semibold">Thao tác</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={showActions ? 9 : 8}
                  className="text-center py-8 text-gray-500"
                >
                  Không có bản ghi nào
                </TableCell>
              </TableRow>
            ) : (
              records.map((record) => (
                <TableRow key={record.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium">
                    {record.shipmentId.slice(0, 8)}...
                  </TableCell>
                  {showDriverColumn && (
                    <TableCell className="text-gray-600">
                      {record.collectedByUserId.slice(0, 8)}...
                    </TableCell>
                  )}
                  <TableCell>{getPaymentTypeBadge(record.paymentType)}</TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(record.expectedAmount)}
                  </TableCell>
                  <TableCell className="text-right font-medium text-blue-600">
                    {formatCurrency(record.collectedAmount)}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{record.payerName}</p>
                      <p className="text-sm text-gray-500">{record.payerPhone}</p>
                    </div>
                  </TableCell>
                  <TableCell>{getRemittanceBadge(record.isRemitted)}</TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {formatDate(record.collectedAt)}
                  </TableCell>
                  {showActions && (
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewDetails?.(record)}
                      >
                        Chi tiết
                      </Button>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <p className="text-sm text-gray-600">
            Hiển thị {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, totalCount)} của{" "}
            {totalCount} bản ghi
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Trước
            </Button>
            <span className="flex items-center px-3 text-sm text-gray-600">
              Trang {page} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Sau
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
