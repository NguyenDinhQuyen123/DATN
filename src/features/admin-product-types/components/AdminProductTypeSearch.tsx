"use client";

import { useEffect, useState } from "react";
import SearchBar from "@/src/shared/components/ui/search-input";

type Props = {
  onSearch: (params: {
    keyword: string;
    typeId: string;
  }) => void;
};

export default function AdminProductTypeSearch({
  onSearch,
}: Props) {
  const [keyword, setKeyword] = useState("");
  const [typeId, setTypeId] = useState("");
     useEffect(() => {
    if (keyword.trim() === "" && typeId === "") {
      onSearch({ keyword: "", typeId: "" }); 
    }
  }, [keyword, typeId]);
  return (
    <SearchBar
      keyword={keyword}
      onKeywordChange={setKeyword}
      selectValue={typeId}
      onSelectChange={setTypeId}
      onSearch={() =>
        onSearch({
          keyword,
          typeId,
        })
      }
    />
  );
}