"use client";

import { useState } from "react";

import SearchBar from "@/src/shared/components/ui/search-input";

import type { GetReceiverAddressesParams } from "../types/receiverAddress.type";

type Props = {
  onSearch: (
    params: GetReceiverAddressesParams
  ) => void;
};

export default function ReceiverAddressSearch({
  onSearch,
}: Props) {
  const [search, setSearch] =
    useState("");

  const [selectValue, setSelectValue] =
    useState("");

  const handleSearch = () => {
    onSearch({
      search: search.trim(),
      page: 1,
    });
  };

  return (
    <SearchBar
      keyword={search}
      onKeywordChange={setSearch}
      selectValue={selectValue}
      onSelectChange={setSelectValue}
      onSearch={handleSearch}
    />
  );
}