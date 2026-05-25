"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";


import SenderReceiverInfo from "../components/create-shipment/sections/SenderReceiverInfo";
import ServiceType from "../components/create-shipment/sections/ServiceType";
import PickupMethod from "../components/create-shipment/sections/PickupMethod";
import NoteChecklist from "../components/create-shipment/sections/NoteChecklist";
import FooterActions from "../components/create-shipment/actions/FooterActions";
import PaymentMethod from "../components/create-shipment/sections/PaymentMethod";
import DeclareGoodsSection from "../components/create-shipment/sections/DeclareGoodsSection";
import PackageSection from "../components/create-shipment/sections/PackageProductInfo";
import ExtraServices from "../components/create-shipment/sections/ExtraServices";

import { useCreateShipment, useCheckoutReview } from "../hooks/useShipment";

import { useDebounce } from "../utils/useDebounce";

import type {
  CreateShipmentRequest,
  PackageForm,
  ReceiverSenderForm,
  ServiceType as ServiceTypeValue,
  PaymentData,
  CreateCheckoutReview,
} from "../types/shipment.type";
import {
  useCreateReceiverAddress,
} from "@/src/features/receiver-address/hooks/useReceiverAddress";
import type { CreateProductRequest } from "@/src/features/product/types/product.type";
import { PostOffice } from "../types/postOffice.type";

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
  const router = useRouter();

  // ================= STATE =================
  const [notes, setNotes] = useState("");
  const [serviceType, setServiceType] =
    useState<ServiceTypeValue>("EXPRESS");

  const [receiverSenderData, setReceiverSenderData] =
    useState<ReceiverSenderForm | null>(null);

  const [pickupPostOffice, setPickupPostOffice] =
    useState<PostOffice | null>(null);

  const [packageData, setPackageData] =
    useState<PackageForm | null>(null);

  const [pickupRegion, setPickupRegion] = useState({
    province: "",
    ward: "",
  });

  const [receiverRegion, setReceiverRegion] = useState({
    province: "",
    ward: "",
  });

  const [declareData, setDeclareData] = useState({
    declaredValue: 0,
    isDeclared: false,
    partialDelivery: false,
  });

  const [paymentData, setPaymentData] = useState<PaymentData>({
    isPaymentSender: false,
    isPaymentReceiver: true,
  });

  // ================= HOOKS =================
  const { mutateAsync: createShipment, isPending: isLoading } =
    useCreateShipment();

  // ================= READY CHECK =================
  const isCheckoutReady = useMemo(() => {
    return !!(
      packageData &&
      receiverSenderData &&
      pickupPostOffice &&
      pickupRegion.province &&
      pickupRegion.ward &&
      receiverRegion.province &&
      receiverRegion.ward
    );
  }, [
    packageData,
    receiverSenderData,
    pickupPostOffice,
    pickupRegion,
    receiverRegion,
  ]);

  // ================= CHECKOUT PAYLOAD =================
  const checkoutPayload = useMemo((): CreateCheckoutReview | null => {
    if (!isCheckoutReady) return null;

    return {
      serviceType,
      productType: packageData!.productType,
      packageCount: packageData!.packageCount,
      weightKg: packageData!.weightKg,
      lengthCm: packageData!.lengthCm,
      widthCm: packageData!.widthCm,
      heightCm: packageData!.heightCm,
      declaredValue: declareData.declaredValue || 0,

      senderLatitude: pickupPostOffice!.latitude ?? 0,
      senderLongitude: pickupPostOffice!.longitude ?? 0,
      receiverLatitude: receiverSenderData!.receiverLatitude,
      receiverLongitude: receiverSenderData!.receiverLongitude,

      senderRegionProvince: pickupRegion.province ,
      senderRegionWard: pickupRegion.ward ,
      receiverRegionProvince: receiverRegion.province ,
      receiverRegionWard: receiverRegion.ward ,
    };
  }, [
    isCheckoutReady,
    serviceType,
    packageData,
    declareData,
    pickupPostOffice,
    receiverSenderData,
    pickupRegion,
    receiverRegion,
  ]);

  // ================= DEBOUNCE =================
  const debouncedPayload = useDebounce(checkoutPayload, 500);

  const {
    data: checkoutData,
    isFetching: isCalculatingFee,
  } = useCheckoutReview(debouncedPayload);

  // ================= SHIPPING FEE (FIXED) =================
  const shippingFee = useMemo(() => {
    if (!checkoutData?.data) return 0;

    return (
      (checkoutData.data.distanceFee ?? 0) +
      (checkoutData.data.weightFee ?? 0)
    );
  }, [checkoutData]);

  const totalOrderValue = checkoutData?.data?.totalFee ?? 0;

  // ================= RECEIVER CHANGE =================
  const handleReceiverChange = useCallback((data: ReceiverSenderForm) => {
    setReceiverSenderData(data);

    setReceiverRegion({
      province: data.receiverRegionProvince || "",
      ward: data.receiverRegionWard || "",
    });
  }, []);

  
  // ================= SUBMIT =================
  const handleSubmit = async (): Promise<boolean> => {
  try {
    if (!isCheckoutReady || !checkoutData) {
      return false;
    }

    const payload: CreateShipmentRequest = {
      senderName: receiverSenderData!.senderName,
      senderPhone: receiverSenderData!.senderPhone,
      senderAddress: receiverSenderData!.senderAddress,

      senderRegionProvince: pickupRegion.province || null,
      senderRegionWard: pickupRegion.ward || null,
      senderLongitude: pickupPostOffice!.longitude || 0,
      senderLatitude: pickupPostOffice!.latitude || 0,

      receiverName: receiverSenderData!.receiverName,
      receiverPhone: receiverSenderData!.receiverPhone,
      receiverAddress: receiverSenderData!.receiverAddress,

      receiverRegionProvince: receiverRegion.province || null,
      receiverRegionWard: receiverRegion.ward || null,
      receiverLongitude:
        receiverSenderData!.receiverLongitude ?? 0,
      receiverLatitude:
        receiverSenderData!.receiverLatitude ?? 0,

      productName: packageData!.productName,
      productType: packageData!.productType,
      productCode: packageData!.productCode,
      productImageUrl: packageData!.productImageUrl,

      weightKg: packageData!.weightKg,
      lengthCm: packageData!.lengthCm,
      widthCm: packageData!.widthCm,
      heightCm: packageData!.heightCm,
      packageCount: packageData!.packageCount,

      shippingFee: shippingFee,
      serviceType,

      declaredValue: declareData.declaredValue,

      declaredValuePercentage: 1,

      totalOrderValue: totalOrderValue,
      declaredValueFee:
        checkoutData?.data?.declaredValueFee ?? 0,

      deliveryDeadlineHours:
        checkoutData?.data?.deliveryDeadlineHours ??
        null,

      isPaymentSender: paymentData.isPaymentSender,
      isPaymentReceiver:
        paymentData.isPaymentReceiver,

      notes,

      storeShipmentCode:
        receiverSenderData!.storeShipmentCode ||
        `ORDER_${Date.now()}`,
    };

    await createShipment(payload);

    return true;
  } catch (err) {
    console.error(err);

    return false;
  }
};
  // ================= UI =================
  return (
    <div className="min-h-screen bg-gray-50 flex">

      <div className="flex-1 p-6 space-y-6">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h1 className="text-xl font-bold">Tạo đơn vận chuyển</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <SenderReceiverInfo onChange={handleReceiverChange} />
            <PackageSection onChange={setPackageData} />
          </div>

          <div className="space-y-6">
            <ServiceType onChange={setServiceType} />

            <PickupMethod
              onChange={(data) => {
                setPickupRegion({
                  province: data.pickupProvince || "",
                  ward: data.pickupWard || "",
                });
                setPickupPostOffice(data.pickupPostOffice || null);
              }}
            />

            <PaymentMethod onChange={setPaymentData} />
            <DeclareGoodsSection onChange={setDeclareData} />
            <NoteChecklist value={notes} onChange={setNotes} />

            <ExtraServices
              totalFee={totalOrderValue}
              distanceFee={checkoutData?.data?.distanceFee ?? 0}
              weightFee={checkoutData?.data?.weightFee ?? 0}
              serviceFee={checkoutData?.data?.serviceFee ?? 0}
              declaredValueFee={checkoutData?.data?.declaredValueFee ?? 0}
              deliveryDeadlineHours={
                checkoutData?.data?.deliveryDeadlineHours ?? null
              }
              loading={isCalculatingFee}
            />
          </div>
        </div>

        <FooterActions
        onSubmit={handleSubmit}
        loading={isLoading}
      />
      </div>
    </div>
  );
}