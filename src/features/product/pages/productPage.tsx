
"use client";

import { useMemo, useState } from "react";



import { useProducts } from "@/src/features/product/hooks/useProduct";
import { useProductType } from "../hooks/useProductType";
import ProductHeader from "../components/ProductHeader";
import ProductTable from "../components/ProductTable";
import ProductPagination from "../components/ProductPagination";

export default function ProductsPage() {

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] =useState(10);

  const [search, setSearch] =useState("");
  const [productTypeCode,setProductTypeCode,] = useState("");

  const queryParams = useMemo(() => ({page, pageSize,search,productTypeCode, }),
    [ page, pageSize, search, productTypeCode,]
  );

  const {data,isLoading, isError,error,} = useProducts(queryParams);
 
  const { useGetAll } = useProductType();

  const {data: productTypeData } = useGetAll({ page: 1, pageSize: 100,});

  const products = Array.isArray(data?.data)
  ? data.data
  : [];

  const pagination = data?.pagination;

  const timestamp = data?.timestamp;


  if (isError) {
    return (
      <div className="p-6">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
          {(error as Error)?.message ||
            "Có lỗi xảy ra"}
        </div>
      </div>
    );
  }

  

  return (
    <div className="space-y-4 p-6">
      {/* TITLE */}
      <div className="flex justify-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Danh sách sản phẩm
        </h1>
      </div>

      {/* HEADER */}
      <ProductHeader
        search={search}
        productTypeCode={
          productTypeCode
        }
       productTypes={
          productTypeData?.data?.data || []
        }
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onProductTypeChange={(
          value
        ) => {
          setProductTypeCode(value);
          setPage(1);
        }}
        onCreateSuccess={() => {
          setPage(1);
        }}
      />

      {/* TABLE */}
      {isLoading ? (
        <div className="rounded-xl border bg-white p-10 text-center text-gray-500 shadow-sm">
          Đang tải dữ liệu...
        </div>
      ) : (
        <ProductTable
          products={products  }
          timestamp={timestamp}
        />
      )}

      {/* PAGINATION */}
      <ProductPagination
        currentPage={
          pagination?.currentPage || 1
        }
        totalPages={
          pagination?.totalPages || 1
        }
        pageSize={
          pagination?.pageSize || 10
        }
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
      />
    </div>
  );
}

