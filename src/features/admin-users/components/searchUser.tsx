"use client";

import { useState } from "react";
import SearchBar from "@/src/shared/components/ui/search-input";

type Props = {
  onSearch: (params: {
    search: string;
    role?: string;
    customerType?: string;
  }) => void;
};

export default function UserSearch({ onSearch }: Props) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");

  const handleSearch = () => {
    onSearch({
      search: search.trim(),
      role: role || undefined,
    });
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);

    if (!value.trim() && !role) {
      onSearch({ search: "", role: undefined });
    }
  };

  const handleRoleChange = (value: string) => {
    setRole(value);

    if (!value && !search.trim()) {
      onSearch({ search: "", role: undefined });
    }
  };

  return (
    <SearchBar
      keyword={search}
      onKeywordChange={handleSearchChange}
      selectValue={role}
      onSelectChange={handleRoleChange}
      onSearch={handleSearch}
    />
  );
}