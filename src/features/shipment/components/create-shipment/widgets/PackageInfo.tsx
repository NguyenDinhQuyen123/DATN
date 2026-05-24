// "use client";

// import { useEffect, useMemo, useState } from "react";

// import type { CargoType } from "@/src/features/shipment/types/shipment.type";

// type Props = {
//   weightKg: number;
//   onChange?: (data: {
//     packageCount: number;
//     cargoType: CargoType;
//     lengthCm: number;
//     widthCm: number;
//     heightCm: number;
//     volumetricWeight: number;
//     chargeableWeight: number;
//   }) => void;
// };

// export default function PackageInfo({ weightKg, onChange }: Props) {
//   const [form, setForm] = useState({
//     packageCount: 1,
//     cargoType: "GOODS" as CargoType,
//     lengthCm: "",
//     widthCm: "",
//     heightCm: "",
//   });

//   const num = (v: string) => Number(v) || 0;

//   const length = num(form.lengthCm);
//   const width = num(form.widthCm);
//   const height = num(form.heightCm);

//   const volumetricWeight = useMemo(() => {
//     if (!length || !width || !height) return 0;
//     return (length * width * height) / 5000;
//   }, [length, width, height]);

//   const chargeableWeight = useMemo(() => {
//     return Math.max(weightKg, volumetricWeight);
//   }, [weightKg, volumetricWeight]);

//   useEffect(() => {
//     if (!onChange) return;

//     onChange({
//       packageCount: form.packageCount,
//       cargoType: form.cargoType,
//       lengthCm: length,
//       widthCm: width,
//       heightCm: height,
//       volumetricWeight,
//       chargeableWeight,
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [
//     form.packageCount,
//     form.cargoType,
//     length,
//     width,
//     height,
//     volumetricWeight,
//     chargeableWeight,
//   ]);

//   return (
//     <div className="bg-white rounded-xl space-y-5">
//       <div className="grid grid-cols-2 gap-3">
//         <div>
//           <label className="text-lg text-semibold text-gray-600">
//             Số kiện
//           </label>
//           <input
//             type="number"
//             className="input mt-1"
//             value={form.packageCount}
//             onChange={(e) =>
//               setForm((prev) => ({
//                 ...prev,
//                 packageCount: Number(e.target.value),
//               }))
//             }
//           />
//         </div>

//         <div>
//           <label className="text-sm text-gray-600">
//             Loại hàng
//           </label>
//           <select
//             className="input mt-1"
//             value={form.cargoType}
//             onChange={(e) =>
//               setForm((prev) => ({
//                 ...prev,
//                 cargoType: e.target.value as CargoType,
//               }))
//             }
//           >
//             <option value="GOODS">Hàng hóa</option>
//             <option value="DOCUMENT">Tài liệu</option>
//             <option value="FRESH">Fresh</option>
//           </select>
//         </div>
//       </div>

//       <div>
//         <label className="text-sm text-gray-600">
//           Kích thước (cm)
//         </label>

//         <div className="grid grid-cols-3 gap-3 mt-1">
//           <input
//             type="number"
//             className="input"
//             placeholder="Dài"
//             value={form.lengthCm}
//             onChange={(e) =>
//               setForm((prev) => ({ ...prev, lengthCm: e.target.value }))
//             }
//           />

//           <input
//             type="number"
//             className="input"
//             placeholder="Rộng"
//             value={form.widthCm}
//             onChange={(e) =>
//               setForm((prev) => ({ ...prev, widthCm: e.target.value }))
//             }
//           />

//           <input
//             type="number"
//             className="input"
//             placeholder="Cao"
//             value={form.heightCm}
//             onChange={(e) =>
//               setForm((prev) => ({ ...prev, heightCm: e.target.value }))
//             }
//           />
//         </div>
//       </div>

//       <div className="bg-gray-50 p-4 rounded-xl">
//         <p className="text-sm text-gray-600">
//           Khối lượng quy đổi
//         </p>

//         <p className="text-sm font-bold text-red-500">
//           {volumetricWeight.toFixed(2)} kg
//         </p>

//         <p className="text-sm text-gray-600">
//           Chargeable: {chargeableWeight.toFixed(2)} kg
//         </p>
//       </div>
//     </div>
//   );
// }