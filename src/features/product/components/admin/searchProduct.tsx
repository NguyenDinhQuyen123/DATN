"use client";

import { useEffect, useState } from "react";
import SearchBar from "@/src/shared/components/ui/search-input";
import { GetProductsParams } from "@/src/features/product/types/product.type";

type Props = {
  onSearch: (params: GetProductsParams) => void;
};

export default function ProductSearch({ onSearch }: Props) {
  const [search, setSearch] = useState("");
  const [productTypeCode, setProductTypeCode] = useState("");

  useEffect(() => {
    if (search.trim() === "" && productTypeCode === "") {
      onSearch({
        search: "",
        productTypeCode: "",
      });
    }
  }, [search, productTypeCode]);

  return (
    <SearchBar
      keyword={search}
      onKeywordChange={setSearch}
      selectValue={productTypeCode}
      onSelectChange={setProductTypeCode}
      onSearch={() =>
        onSearch({
          search,
          productTypeCode,
        })
      }
    />
  );
}