import React from "react";

export type ColumnDef<T> = {
  key: string;
  label: string;
  align?: "left" | "center" | "right";
  width?: string;
  render: (row: T, index: number) => React.ReactNode;
};

type Props<T> = {
  columns: ColumnDef<T>[];
  data: T[];
  isLoading?: boolean;
  emptyText?: string;
  loadingText?: string;
  keyExtractor: (row: T) => string;
  stickyHeader?: boolean;
};

function SkeletonRow({ cols }: { cols: number }) {
  return (
    <div
      className="grid items-center gap-4 px-6 py-4"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: cols }).map((_, i) => (
        <div
          key={i}
          className="h-4 animate-pulse rounded-md bg-gray-200"
        />
      ))}
    </div>
  );
}

export default function FormatTable<T>({
  columns,
  data,
  isLoading = false,
  emptyText = "Không có dữ liệu",
  loadingText = "Đang tải...",
  keyExtractor,
  stickyHeader = false,
}: Props<T>) {
  const gridStyle = {
    gridTemplateColumns: columns
      .map((c) => c.width ?? "minmax(0, 1fr)")
      .join(" "),
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* HEADER */}
      <div
        className={`grid gap-4 border-b border-gray-200 bg-gray-50 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-600 ${
          stickyHeader ? "sticky top-0 z-10" : ""
        }`}
        style={gridStyle}
      >
        {columns.map((col) => (
          <div
            key={col.key}
            className={
              col.align === "right"
                ? "text-right"
                : col.align === "center"
                ? "text-center"
                : "text-left"
            }
          >
            {col.label}
          </div>
        ))}
      </div>

      <div className="divide-y divide-gray-100">
        {isLoading ? (
          <>
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonRow key={i} cols={columns.length} />
            ))}
            <div className="py-3 text-center text-xs text-gray-400">
              {loadingText}
            </div>
          </>
        ) : data.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-gray-400">
            <svg
              className="h-10 w-10 opacity-40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4"
              />
            </svg>
            <span className="text-sm">{emptyText}</span>
          </div>
        ) : (
  
          data.map((row, index) => (
            <div
              key={keyExtractor(row)}
              className="grid items-center gap-4 px-6 py-4 transition-all duration-150 hover:bg-orange-50/50"
              style={gridStyle}
            >
              {columns.map((col) => (
                <div
                  key={col.key}
                  className={
                    col.align === "right"
                      ? "text-right"
                      : col.align === "center"
                      ? "text-center"
                      : "text-left"
                  }
                >
                  {col.render(row, index)}
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}