// "use client";

// import { useEffect, useState } from "react";

// import ProductSearch from "../components/admin/searchProduct";
// import ProductTable from "../components/admin/productTable";
// import PaginationProduct from "../components/admin/paginationProduct";
// import ProductFormModal from "../components/admin/productFormModal";
// import {
//   confirmDelete,
//   showDeleteSuccess,
//   showDeleteError,
// } from "@/src/shared/utils/confirm-dialog";

// import { useProduct } from "../hooks/useProduct";
// import {
//   GetProductsParams,
//   Product,
// } from "@/src/features/product/types/product.type";

// export default function AdminProductPage() {
//   const { useGetAll, useDelete } = useProduct();

//   const { mutate: deleteProduct } = useDelete();

//   const [params, setParams] = useState<GetProductsParams>({
//     page: 1,
//     pageSize: 10,
//     search: "",
//     productTypeCode: "",
//   });

//   const { data, isLoading } = useGetAll(params);

//   const [products, setProducts] = useState<Product[]>([]);
//   const [pagination, setPagination] = useState({
//     currentPage: 1,
//     pageSize: 10,
//     totalCount: 0,
//     totalPages: 1,
//     hasNext: false,
//     hasPrevious: false,
//   });

//   const [openModal, setOpenModal] = useState(false);
//   const [editId, setEditId] = useState<string | null>(null);

//   useEffect(() => {
//     if (data?.data) {
//       setProducts(data.data);
//       setPagination(data.pagination);
//     }
//   }, [data]);

//   const handleSearch = (searchParams: GetProductsParams) => {
//     setParams((prev) => ({
//       ...prev,
//       ...searchParams,
//       page: 1,
//     }));
//   };

//   const handlePageChange = (page: number) => {
//     setParams((prev) => ({
//       ...prev,
//       page,
//     }));
//   };

//   const handleEdit = (id: string) => {
//     setEditId(id);
//     setOpenModal(true);
//   };

//   const handleAdd = () => {
//     setEditId(null);
//     setOpenModal(true);
//   };

//   const handleDelete = (id: string) => {
//     confirmDelete(() => {
//       deleteProduct(id, {
//         onSuccess: showDeleteSuccess,
//         onError: showDeleteError,
//       });
//     });
//   };

//   return (
//   <div className="p-6 space-y-6">

//      <div className="p-6 space-y-4">
//         <h1 className="text-3xl font-semibold text-center text-blue-600 mb-4">
//             Quản lý sản phẩm
//         </h1>
//       <div className="flex items-center gap-3">
//         <ProductSearch onSearch={handleSearch} />
//         <button
//           onClick={handleAdd}
//           className="h-10 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-md whitespace-nowrap"
//         >
//           + Thêm mới
//         </button>
//       </div>
//        <p className=" text-gray-500 text-sm">
//           Tổng số loại sản phẩm:{" "}
//             <span className="font-semibold text-red-600">
//                 {data?.pagination?.totalCount ?? 0}
//             </span>
//         </p>
//     </div>
//     <ProductTable
//       data={products}
//       isLoading={isLoading}
//       onEdit={handleEdit}
//       onDelete={handleDelete}
//     />

//     <div className="flex justify-center pt-4">
//       <PaginationProduct
//         pagination={pagination}
//         onPageChange={handlePageChange}
//       />
//     </div>

//     <ProductFormModal
//       open={openModal}
//       onClose={() => setOpenModal(false)}
//       editId={editId}
//     />
//   </div>
// );
// }