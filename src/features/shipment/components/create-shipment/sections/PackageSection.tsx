"use client";

import { useCallback, useEffect, useState } from "react";

import PackageProductInfo from "../widgets/PackageProductInfo";
import PackageInfo from "../widgets/PackageInfo";

import type { CreateProductRequest } from "@/src/features/product/types/product.type";
import type { PackageDataType } from "@/src/features/shipment/types/shipment.type";

type Props = {
  onChange?: (data: {
    product: CreateProductRequest;
    packageInfo: PackageDataType;
  }) => void;
};

const defaultProduct: CreateProductRequest = {
  productCode: "",
  productName: "",
  weightKg: 0,
  productTypeCode: "",
  userId: "",
};

const defaultPackage: PackageDataType = {
  packageCount: 1,
  cargoType: "GOODS",
  lengthCm: 0,
  widthCm: 0,
  heightCm: 0,
  volumetricWeight: 0,
  chargeableWeight: 0,
};

export default function PackageSection({ onChange }: Props) {
  const [product, setProduct] = useState(defaultProduct);
  const [packageInfo, setPackageInfo] = useState(defaultPackage);

  const handleProductChange = useCallback((data: CreateProductRequest) => {
    setProduct(data);
  }, []);

  const handlePackageChange = useCallback((data: PackageDataType) => {
    setPackageInfo(data);
  }, []);
  

useEffect(() => {
  const timeout = setTimeout(() => {
    onChange?.({
      product,
      packageInfo,
    });
  }, 50);

  return () => clearTimeout(timeout);
}, [product, packageInfo]);
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg space-y-5">
      <h1 className="font-semibold text-xl text-red-500">
        4. Thông tin sản phẩm
      </h1>

      <PackageProductInfo onChange={handleProductChange} />

      <PackageInfo weightKg={product.weightKg} onChange={handlePackageChange} />
    </div>
  );
}