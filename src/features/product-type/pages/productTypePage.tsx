// "use client";

// import { useMemo, useState } from "react";
// import { useProductType } from "../hooks/useProductType";

// import PaginationProductType from "../components/ProductTypePagination";
// import {
//   confirmDelete,
//   showDeleteSuccess,
//   showDeleteError,
// } from "@/src/shared/utils/confirm-dialog";

// import ProductTypeSearch from "../components/ProductTypeSearch";
// import ProductTypeTable from "../components/productTypeTable";
// import ProductTypeFormModal from "../components/productTypeFormModal";

// export default function ProductTypePage() {
//   const { useGetAll, useDelete } = useProductType();

//   // ─────────────────────────────
//   // STATE
//   // ─────────────────────────────
//   const [page, setPage] = useState(1);

//   const [searchParams, setSearchParams] = useState({
//     keyword: "",
//     typeId: "",
//   });

//   const [open, setOpen] = useState(false);
//   const [editId, setEditId] = useState<string | null>(null);

//   // ─────────────────────────────
//   // MEMO QUERY PARAMS (FIX REFETCH BUG)
//   // ─────────────────────────────
//   const queryParams = useMemo(() => {
//     return {
//       page,
//       pageSize: 10,
//       search: searchParams.keyword,
//       typeId: searchParams.typeId,
//     };
//   }, [page, searchParams]);

//   // ─────────────────────────────
//   // QUERY
//   // ─────────────────────────────
//   const { data, isLoading } = useGetAll(queryParams);

//   const { mutate: deleteProductType } = useDelete();

//   // ─────────────────────────────
//   // DERIVED DATA
//   // ─────────────────────────────
//   const productTypes = data?.data ?? [];
//   const pagination = data?.pagination ?? null;

//   // ─────────────────────────────
//   // HANDLERS
//   // ─────────────────────────────
//   const handleDelete = (id: string) => {
//     confirmDelete(() => {
//       deleteProductType(id, {
//         onSuccess: showDeleteSuccess,
//         onError: showDeleteError,
//       });
//     });
//   };

//   const handleCloseModal = () => {
//     setOpen(false);
//     setEditId(null);
//   };

//   // ─────────────────────────────
//   // UI
//   // ─────────────────────────────
//   return (
//     <div className="p-6 space-y-4">
//       <h1 className="text-3xl font-semibold text-center text-blue-600 mb-4">
//         Quản lý danh sách loại sản phẩm
//       </h1>

//       {/* SEARCH + ADD */}
//       <div className="flex items-center justify-between gap-4 mt-4">
//         <div className="flex-1">
//           <ProductTypeSearch
//             onSearch={(params) => {
//               setPage(1);
//               setSearchParams(params);
//             }}
//           />
//         </div>

//         <button
//           onClick={() => {
//             setEditId(null);
//             setOpen(true);
//           }}
//           className="h-10 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-md whitespace-nowrap"
//         >
//           + Thêm mới
//         </button>
//       </div>

//       {/* TOTAL */}
//       <p className="text-gray-500 text-sm">
//         Tổng số loại sản phẩm:{" "}
//         <span className="font-semibold text-red-600">
//           {data?.pagination?.totalCount ?? 0}
//         </span>
//       </p>

//       {/* TABLE */}
//       <ProductTypeTable
//         data={productTypes}
//         isLoading={isLoading}
//         onEdit={(id) => {
//           setEditId(id);
//           setOpen(true);
//         }}
//         onDelete={handleDelete}
//       />

//       {/* PAGINATION */}
//       {pagination && (
//         <PaginationProductType
//           pagination={pagination}
//           onPageChange={(newPage) => setPage(newPage)}
//         />
//       )}

//       {/* MODAL */}
//       <ProductTypeFormModal
//         open={open}
//         onClose={handleCloseModal}
//         editId={editId}
//       />
//     </div>
//   );
// }