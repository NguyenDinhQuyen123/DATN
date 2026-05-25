
"use client";

import { useState } from "react";

import ProductHeader from "@/src/features/product/components/main/ProductHeader";
import ProductPagination from "@/src/features/product/components/main/ProductPagination";
import ProductSearch from "@/src/features/product/components/main/ProductSearch";
import ProductTable from "@/src/features/product/components/main/ProductTable";

import { useProduct } from "@/src/features/product/hooks/useProduct";
import { useProductType } from "@/src/features/admin-product-types/hooks/useProductType";

export default function ProductsPage() {
  const [page, setPage] = useState(1);

  const [pageSize, setPageSize] =
    useState(10);

  const [search, setSearch] =
    useState("");

  const [
    productTypeCode,
    setProductTypeCode,
  ] = useState("");

  // PRODUCT
  const { useGetAll } = useProduct();

  const { data, isLoading } = useGetAll({
    page,
    pageSize,
    search,
    productTypeCode,
  });

  // PRODUCT TYPE
  const {
    useGetAll: useGetAllProductTypes,
  } = useProductType();

  const { data: productTypeData } =
    useGetAllProductTypes({
      page: 1,
      pageSize: 100,
    });

  const products = data?.data || [];

  const pagination = data?.pagination;

  const timestamp = data?.timestamp;

  return (
    <div className="space-y-6 p-6">
      <ProductHeader />

  
      <ProductSearch
        search={search}
        productTypeCode={
          productTypeCode
        }
        productTypes={
          productTypeData?.data || []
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
      />

      {/* TABLE */}
      {isLoading ? (
        <div className="rounded-xl border bg-white p-10 text-center">
          Loading...
        </div>
      ) : (
        <ProductTable
          products={products}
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