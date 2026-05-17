"use client";

import { useMemo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

import Sidebar from "@/src/shared/components/layout/dashboard-sidebar";

import SenderReceiverInfo from "../components/create-shipment/sections/SenderReceiverInfo";
import ServiceType from "../components/create-shipment/sections/ServiceType";
import PickupMethod from "../components/create-shipment/sections/PickupMethod";
import NoteChecklist from "../components/create-shipment/sections/NoteChecklist";
import ExtraServices from "../components/create-shipment/sections/ExtraServices";
import FooterActions from "../components/create-shipment/actions/FooterActions";
import PaymentMethod from "../components/create-shipment/sections/PaymentMethod";
import DeclareGoodsSection from "../components/create-shipment/sections/DeclareGoodsSection";
import PackageSection from "../components/create-shipment/sections/PackageSection";

import { useShipment } from "../hooks/useShipment";
import { useProduct } from "@/src/features/product/hooks/useProduct";
import { useReceiverAddress } from "@/src/features/receiver-address/hooks/useReceiverAddress";

import {
  getDeadline,
  getEstimatedDate,
  formatEstimatedDate,
} from "../utils/deline";

import { mapToCreateReceiverAddressRequest } from "@/src/features/receiver-address/mappers/receiverAddress.mapper";

import type {
  CreateShipmentRequest,
  PackageDataType,
  ReceiverSenderForm,
  ServiceType as ServiceTypeValue,
  PaymentData,
} from "../types/shipment.type";
import {
  useCreateReceiverAddress,
} from "@/src/features/receiver-address/hooks/useReceiverAddress";
import type { CreateProductRequest } from "@/src/features/product/types/product.type";

import type { PostOffice } from "@/src/features/post-office/types/postOffice.type";

const loadDraft = () => {
  try {
    if (typeof window === "undefined") return null;

    const draft = localStorage.getItem("shipment_draft");

    return draft ? JSON.parse(draft) : null;
  } catch {
    return null;
  }
};

export default function CreateShipmentPage() {
  const draft = loadDraft();

  const router = useRouter();



  const [notes, setNotes] = useState(draft?.notes || "");

  const [serviceType, setServiceType] =
    useState<ServiceTypeValue>(
      draft?.serviceType || "EXPRESS"
    );

  const [receiverSenderData, setReceiverSenderData] =
    useState<ReceiverSenderForm | null>(null);

  const [pickupPostOffice, setPickupPostOffice] =
    useState<PostOffice | null>(null);

  const [product, setProduct] =
    useState<CreateProductRequest | null>(null);

  const [packageData, setPackageData] = useState<{
    product: CreateProductRequest;
    packageInfo: PackageDataType;
  } | null>(null);

  const [pickupRegion, setPickupRegion] =
    useState({
      province: "",
      ward: "",
    });

  const [receiverRegion, setReceiverRegion] =
    useState({
      province: "",
      ward: "",
    });

  const [declareData, setDeclareData] =
    useState({
      declaredValue: 0,
      isDeclared: false,
      partialDelivery: false,
    });

  const [paymentData, setPaymentData] =
    useState<PaymentData>({
      isPaymentSender: false,
      isPaymentReceiver: true,
    });


  const { createShipment, isLoading } =
    useShipment();

  const { useCreate } = useProduct();

  const {
    mutateAsync: createProduct,
  } = useCreate();


const {
  mutateAsync: createReceiverAddress,
} = useCreateReceiverAddress();


  const handleReceiverChange = useCallback(
    (data: ReceiverSenderForm) => {
      setReceiverSenderData(data);

      setReceiverRegion({
        province:
          data.receiverRegionProvince || "",
        ward: data.receiverRegionWard || "",
      });
    },
    []
  );



  const distance = useMemo(() => {
    if (
      !pickupRegion.province ||
      !receiverRegion.province
    ) {
      return null;
    }

    if (
      pickupRegion.province ===
      receiverRegion.province
    ) {
      return pickupRegion.ward ===
        receiverRegion.ward
        ? 5
        : 15;
    }

    return 40;
  }, [pickupRegion, receiverRegion]);


  const deadline = useMemo(() => {
    if (!distance) return null;

    return getDeadline(serviceType, distance);
  }, [serviceType, distance]);



  const estimatedDate = useMemo(() => {
    if (!deadline) return null;

    return getEstimatedDate(deadline);
  }, [deadline]);

  // =========================
  // CREATE PRODUCT
  // =========================

  const handleCreateProduct = async () => {
    if (!product) return null;

    try {
      const result = await createProduct(
        product
      );

      return result;
    } catch (err) {
      console.error(
        "CREATE PRODUCT ERROR:",
        err
      );

      return null;
    }
  };

  // =========================
  // CREATE RECEIVER ADDRESS
  // =========================

  const handleCreateReceiverAddress =
    async () => {
      console.log("receiverSenderData", receiverSenderData);
    console.log("pickupPostOffice", pickupPostOffice);
      if (
        !receiverSenderData ||
        !pickupPostOffice
      ) {
        return null;
      }

      try {
        const payload =
          mapToCreateReceiverAddressRequest(
            receiverSenderData,
            pickupPostOffice,
            notes
          );
          console.log(
            "RECEIVER PAYLOAD",
            JSON.stringify(payload, null, 2)
          );

        const result =
          await createReceiverAddress(payload);
            console.log("result", result);
        return result;
      } catch (err) {
        console.error(
          "CREATE RECEIVER ADDRESS ERROR:",
          err
        );

        return null;
      }
    };

  // =========================
  // SUBMIT
  // =========================

const handleSubmit = async () => {
  try {
    // =========================
    // VALIDATE
    // =========================

    if (!receiverSenderData) {
      console.error("Missing receiverSenderData");
      return;
    }

    if (!pickupPostOffice) {
      console.error("Missing pickupPostOffice");
      return;
    }

    if (!product) {
      console.error("Missing product");
      return;
    }

    if (!packageData) {
      console.error("Missing packageData");
      return;
    }

    // =========================
    // 1. CREATE RECEIVER ADDRESS
    // =========================

    const createdReceiver =
      await handleCreateReceiverAddress();

    console.log(
      "createdReceiver",
      createdReceiver
    );

    if (!createdReceiver) {
      console.error(
        "Không tạo được receiver address"
      );

      return;
    }

    // =========================
    // 2. CREATE PRODUCT
    // =========================

    const createdProduct =
      await handleCreateProduct();

    console.log(
      "createdProduct",
      createdProduct
    );

    if (!createdProduct?.data) {
      console.error(
        "Không tạo được product"
      );

      return;
    }

    // =========================
    // 3. CREATE SHIPMENT
    // =========================

    const payload: CreateShipmentRequest =
      {
        // sender
        senderName:
          receiverSenderData.senderName,

        senderPhone:
          receiverSenderData.senderPhone,

        senderAddress:
          receiverSenderData.senderAddress,

        senderRegionProvince:
          pickupRegion.province,

        senderRegionWard:
          pickupRegion.ward,

        // receiver
        receiverName:
          receiverSenderData.receiverName,

        receiverPhone:
          receiverSenderData.receiverPhone,

        receiverAddress:
          receiverSenderData.receiverAddress,

        receiverRegionProvince:
          receiverRegion.province,

        receiverRegionWard:
          receiverRegion.ward,

        // product
        productName:
          createdProduct.data.productName,

        weightKg:
          createdProduct.data.weightKg,

        cargoType:
          packageData.packageInfo.cargoType,

        lengthCm:
          packageData.packageInfo.lengthCm,

        widthCm:
          packageData.packageInfo.widthCm,

        heightCm:
          packageData.packageInfo.heightCm,

        packageCount:
          packageData.packageInfo.packageCount,

        // shipment
        shippingFee: 0,

        serviceType,

        // declare
        declaredValue:
          declareData.declaredValue,

        declaredValuePercentage: 0.01,

        declaredValueFee: Math.floor(
          declareData.declaredValue * 0.01
        ),

        partialDelivery:
          declareData.partialDelivery,

        // delivery
        deliveryDeadlineHours:
          deadline || 0,

        // payment
        isPaymentSender:
          paymentData.isPaymentSender,

        isPaymentReceiver:
          paymentData.isPaymentReceiver,

        // notes
        notes,

        // order code
        storeShipmentCode:
          receiverSenderData.storeShipmentCode ||
          `ORDER_${Date.now()}`,
      };

    console.log(
      "SHIPMENT PAYLOAD",
      payload
    );

    const shipmentResult =
      await createShipment(payload);

    console.log(
      "shipmentResult",
      shipmentResult
    );

    // =========================
    // SUCCESS
    // =========================

    localStorage.removeItem(
      "shipment_draft"
    );

    router.push("/main/dashboard");

  } catch (err: unknown) {
    console.error(
      "CREATE RECEIVER ADDRESS ERROR:",
      err
    );

    return null;
  }
};
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <div className="flex-1 p-6 space-y-6">
        {/* HEADER */}
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h1 className="text-xl font-bold">
            Tạo đơn vận chuyển
          </h1>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT */}
          <div className="space-y-6">
            <SenderReceiverInfo
              onChange={handleReceiverChange}
            />

            <PackageSection
              onChange={(data) => {
                setProduct(data.product);

                setPackageData(data);
              }}
            />
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            <ServiceType
              onChange={({ serviceType }) =>
                setServiceType(serviceType)
              }
            />

            <PickupMethod
              onChange={(data) => {
                setPickupRegion({
                  province:
                    data.pickupProvince || "",

                  ward:
                    data.pickupWard || "",
                });

                setPickupPostOffice(
                  data.pickupPostOffice ||
                    null
                );
              }}
            />

            <PaymentMethod
              onChange={setPaymentData}
            />

            <DeclareGoodsSection
              onChange={setDeclareData}
            />

            <NoteChecklist
              value={notes}
              onChange={setNotes}
            />

            <ExtraServices
              serviceType={serviceType}
              weightKg={
                packageData?.product
                  .weightKg || 0
              }
              distance={distance || 0}
              declaredValue={
                declareData.declaredValue
              }
              isDeclared={
                declareData.isDeclared
              }
            />

            {estimatedDate && (
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <p className="text-sm text-gray-500">
                  Thời gian giao dự kiến
                </p>

                <p className="text-lg font-bold text-red-500">
                  {formatEstimatedDate(
                    estimatedDate
                  )}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <FooterActions
          onReset={() => {}}
          onSaveDraft={() => {}}
          onSubmit={handleSubmit}
          loading={isLoading(
            "createShipment"
          )}
        />
      </div>
    </div>
  );
}