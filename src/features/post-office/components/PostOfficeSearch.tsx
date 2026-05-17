"use client";

import { useState } from "react";
import SearchBar from "@/src/shared/components/ui/search-input";

type Props = {
  onSearch: (params: {
    keyword: string;
    province: string;
    isActive?: boolean;
  }) => void;
};

export default function PostOfficeSearch({ onSearch }: Props) {
  const [keyword, setKeyword] = useState("");
  const [province, setProvince] = useState("");

  const handleSearch = () => {
    onSearch({ keyword: keyword.trim(), province });
  };

  const handleKeywordChange = (value: string) => {
    setKeyword(value);
    if (value.trim() === "" && province === "") {
      onSearch({ keyword: "", province: "", isActive: undefined });
    }
  };

  const handleProvinceChange = (value: string) => {
    setProvince(value);
    if (keyword.trim() === "" && value === "") {
      onSearch({ keyword: "", province: "", isActive: undefined });
    }
  };

  return (
    <SearchBar
      keyword={keyword}
      onKeywordChange={handleKeywordChange}
      selectValue={province}
      onSelectChange={handleProvinceChange}
      onSearch={handleSearch}
    />
  );
}