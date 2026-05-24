// "use client";

// import { useEffect, useMemo, useState } from "react";

import { useProductType } from "@/src/features/admin-product-types/hooks/useProductType";
import { useProfile } from "@/src/features/profile/hooks/useProfile";

import type { CreateProductRequest } from "@/src/features/product/types/product.type";
import type { ProductType } from "@/src/features/admin-product-types/types/productType.type";

// type Props = {
//   onChange?: (data: CreateProductRequest) => void;
// };

// export default function PackageProductInfo({ onChange }: Props) {
//   const { useGetAll } = useProductType();
//   const { data: productTypeRes } = useGetAll();

//   const productTypes: ProductType[] = useMemo(
//     () => productTypeRes?.data ?? [],
//     [productTypeRes?.data]
//   );

//   const { data: profile } = useProfile();
//   const userId = profile?.id ?? "";

//   const [form, setForm] = useState<CreateProductRequest>({
//     productCode: "",
//     productName: "",
//     weightKg: 0,
//     productTypeCode: "",
//     userId: "",
//   });

//   useEffect(() => {
//     if (!userId) return;

//     setForm((prev) => {
//       if (prev.userId === userId) return prev;
//       return { ...prev, userId };
//     });
//   }, [userId]);


//   useEffect(() => {
//     if (!onChange) return;
//     onChange(form);
//   }, [form, onChange]);


//   const selectedType = useMemo(() => {
//     return productTypes.find((t) => t.code === form.productTypeCode);
//   }, [productTypes, form.productTypeCode]);

//   // =========================
//   // HANDLE CHANGE (NO SIDE EFFECT)
//   // =========================
//   const handleChange = <K extends keyof CreateProductRequest>(
//     key: K,
//     value: CreateProductRequest[K]
//   ) => {
//     setForm((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   };

//   return (
//     <div className="bg-white  rounded-xl space-y-5">
//       {/* PRODUCT CODE */}
//       <div>
//         <label className="text-sm text-gray-600">Mã sản phẩm</label>
//         <input
//           className="input mt-1"
//           value={form.productCode}
//           onChange={(e) => handleChange("productCode", e.target.value)}
//         />
//       </div>

//       {/* PRODUCT NAME */}
//       <div>
//         <label className="text-sm text-gray-600">Tên sản phẩm</label>
//         <input
//           className="input mt-1"
//           value={form.productName}
//           onChange={(e) => handleChange("productName", e.target.value)}
//         />
//       </div>

//       {/* PRODUCT TYPE */}
//       <div>
//         <label className="text-sm text-gray-600">Loại sản phẩm</label>

//         <select
//           className="input mt-1"
//           value={form.productTypeCode}
//           onChange={(e) => handleChange("productTypeCode", e.target.value)}
//         >
//           <option value="">-- Chọn loại sản phẩm --</option>

//           {productTypes.map((type) => (
//             <option key={type.code} value={type.code}>
//               {type.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* WEIGHT */}
//       <div>
//         <label className="text-sm text-gray-600">Trọng lượng (kg)</label>

//         <input
//           type="number"
//           step="0.1"
//           className="input mt-1"
//           value={form.weightKg}
//           onChange={(e) =>
//             handleChange("weightKg", Number(e.target.value))
//           }
//         />

//         {selectedType && (
//           <p className="text-xs text-gray-500 mt-1">
//             Cho phép: {selectedType.weightMin} - {selectedType.weightMax} kg
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }