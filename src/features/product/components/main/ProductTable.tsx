"use client";

import type { Product } from "../../types/product.type";
import EmptyProduct from "./EmptyProduct";

type Props = {
  products: Product[];
  timestamp?: string;
};

export default function ProductTable({
  products,
  timestamp,
}: Props) {
  const totalProducts = products.length;

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* HEADER */}
      <div className="grid grid-cols-4 items-center border-b border-gray-200 bg-gray-50 px-6 py-4">
        <div>
          <p className="text-sm text-gray-500">
            Tổng số sản phẩm:{" "}
            <span className="font-semibold text-blue-600">
              {totalProducts}
            </span>
          </p>
        </div>

        <div className="col-span-2 flex justify-center">
     
        </div>

        <div className="flex justify-end">
          <div className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            {timestamp
              ? `Cập nhật: ${new Date(timestamp).toLocaleDateString("vi-VN")}`
              : "Chưa có dữ liệu"}
          </div>
        </div>
      </div>

      {/* TABLE HEADER */}
      <div className="grid grid-cols-[40px_200px_300px_180px_180px_150px_200px_200px] bg-gray-100 px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide text-gray-700">
        <div>#</div>
        <div>Mã SP</div>
        <div>Tên sản phẩm</div>
        <div>Trọng lượng</div>
        <div>Số đơn</div>
        <div>Loại hàng</div>
        <div>Ngày tạo</div>
        <div>Trạng thái</div>
      </div>

      {products.length === 0 ? (
        <EmptyProduct />
      ) : (
        <div className="divide-y divide-gray-100">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`grid grid-cols-[40px_200px_300px_180px_180px_150px_200px_200px] items-center justify-items-center px-6 py-4 transition-all duration-200 hover:bg-blue-50 ${
                index % 2 === 0 ? "bg-white" : "bg-gray-50/40"
              }`}
            >
              {/* STT */}
              <div className="font-medium text-gray-700">
                {index + 1}
              </div>

              <div className="font-semibold text-gray-800">
                {product.productCode}
              </div>

              <div className="font-medium text-gray-700">
                {product.productName}
              </div>

              <div>
                <span className="rounded-lg bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700">
                  {product.weightKg} kg
                </span>
              </div>

              <div>
                <span className="font-semibold text-gray-800">
                  {product.orderCount ?? 0}
                </span>
              </div>

              <div>
                <span className="rounded-lg bg-purple-100 px-3 py-1 text-sm font-medium text-purple-700">
                  {product.productTypeCode}
                </span>
              </div>

              <div className="text-sm text-gray-600">
                {timestamp
                  ? new Date(timestamp).toLocaleDateString("vi-VN")
                  : "-"}
              </div>

              <div>
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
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
          ))}
        </div>
      )}
    </div>
  );
}