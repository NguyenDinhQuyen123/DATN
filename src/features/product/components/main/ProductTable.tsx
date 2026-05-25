"use client";

import type { Product } from "../../types/product.type";
import EmptyProduct from "./EmptyProduct";

type Props = {
  products?: Product[];
  timestamp?: string;
};

export default function ProductTable({products,timestamp }: Props) {

  const totalProducts = products?.length;
  
  return (
  <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
    {/* HEADER */}
    <div className="flex flex-col gap-3 border-b border-gray-200 bg-gray-50 px-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p className="text-sm text-gray-500">
        Tổng số sản phẩm:{" "}
        <span className="font-semibold text-blue-600">
          {totalProducts}
        </span>
      </p>

      <div className="rounded-full bg-blue-100 px-4 py-2 text-xs sm:text-sm font-medium text-blue-700">
        {timestamp
          ? `Cập nhật: ${new Date(timestamp).toLocaleDateString(
              "vi-VN"
            )}`
          : "Chưa có dữ liệu"}
      </div>
    </div>

    {/* TABLE */}
    <div className="overflow-x-auto">
      {/* TABLE HEADER */}
      <div className="min-w-[900px] grid grid-cols-8 bg-gray-100 px-3 py-3 text-center text-xs sm:text-sm font-semibold uppercase tracking-wide text-gray-700 sm:px-6">
        <div>#</div>
        <div>Mã SP</div>
        <div>Tên sản phẩm</div>
        <div>Trọng lượng</div>
        <div>Số đơn</div>
        <div>Loại hàng</div>
        <div>Ngày tạo</div>
        <div>Trạng thái</div>
      </div>

      {products?.length === 0 ? (
        <EmptyProduct />
      ) : (
        <div className="divide-y divide-gray-100">
          {products?.map((product, index) => {
            return (
              <div
                key={product.id}
                className={`min-w-[900px] grid grid-cols-8 items-center justify-items-center px-3 py-4 text-center transition-all duration-200 hover:bg-blue-50 sm:px-6 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-gray-50/40"
                }`}
              >
                {/* STT */}
                <div className="font-medium text-gray-700">
                  {index + 1}
                </div>

                {/* Mã SP */}
                <div className="font-semibold text-gray-800 break-words">
                  {product.productCode}
                </div>

                {/* Tên */}
                <div className="font-medium text-gray-700 break-words">
                  {product.productName}
                </div>

                {/* Weight */}
                <div>
                  <span className="rounded-lg bg-orange-100 px-2 py-1 text-xs sm:text-sm font-medium text-orange-700">
                    {product.weightKg} kg
                  </span>
                </div>

                {/* Orders */}
                <div>
                  <span className="font-semibold text-gray-800">
                    {product.orderCount ?? 0}
                  </span>
                </div>

                {/* Type */}
                <div>
                  <span className="rounded-lg bg-purple-100 px-2 py-1 text-xs sm:text-sm font-medium text-purple-700">
                    {product.productTypeCode}
                  </span>
                </div>

                {/* Date */}
                <div className="text-xs sm:text-sm text-gray-600">
                  {timestamp
                    ? new Date(timestamp).toLocaleDateString(
                        "vi-VN"
                      )
                    : "-"}
                </div>

                {/* Status */}
                <div>
                  <span
                    className={`inline-flex rounded-full px-2 py-1 text-xs sm:text-sm font-medium ${
                      product.productStatus === "ACTIVE"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.productStatus === "ACTIVE"
                      ? "Hoạt động"
                      : "Không hoạt động"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </div>
);
}