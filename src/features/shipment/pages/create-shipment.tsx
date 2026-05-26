"use client";

import { useMemo, useState, useCallback } from "react";

import SenderReceiverInfo from "../components/create-shipment/sections/SenderReceiverInfo";
import ServiceType from "../components/create-shipment/sections/ServiceType";
import DropoffMethodSection, {
  type DropoffChangeData,
} from "../components/create-shipment/sections/DropoffMethod";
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

export default function CreateShipmentPage() {

  // ================= STATE =================
  const [notes, setNotes] = useState("");
  const [serviceType, setServiceType] = useState<ServiceTypeValue>("EXPRESS");
  const [receiverSenderData, setReceiverSenderData] =
    useState<ReceiverSenderForm | null>(null);
  const [dropoffData, setDropoffData] = useState<DropoffChangeData | null>(null);
  const [packageData, setPackageData] = useState<PackageForm | null>(null);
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


  const senderLat = dropoffData?.senderLatitude ?? 0;
  const senderLng = dropoffData?.senderLongitude ?? 0;

  // ================= READY CHECK =================
  const isCheckoutReady = useMemo(
    () =>
      !!(
        packageData &&
        receiverSenderData &&
        dropoffData &&
        receiverRegion.province &&
        receiverRegion.ward
      ),
    [packageData, receiverSenderData, dropoffData, receiverRegion]
  );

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

      senderLatitude: senderLat,
      senderLongitude: senderLng,
      receiverLatitude: receiverSenderData!.receiverLatitude,
      receiverLongitude: receiverSenderData!.receiverLongitude,

      senderRegionProvince:
        dropoffData?.dropoffMethod === "POST_OFFICE_DROPOFF"
          ? (dropoffData.dropoffPostOffice.province ?? "")
          : "",
      senderRegionWard:
        dropoffData?.dropoffMethod === "POST_OFFICE_DROPOFF"
          ? (dropoffData.dropoffPostOffice.address?? "")
          : "",

      receiverRegionProvince: receiverRegion.province,
      receiverRegionWard: receiverRegion.ward,
    };
  }, [
    isCheckoutReady,
    serviceType,
    packageData,
    declareData,
    senderLat,
    senderLng,
    dropoffData,
    receiverSenderData,
    receiverRegion,
  ]);

  // ================= DEBOUNCE =================
  const debouncedPayload = useDebounce(checkoutPayload, 500);

  const { data: checkoutData, isFetching: isCalculatingFee } =
    useCheckoutReview(debouncedPayload);



  // ================= SHIPPING FEE =================
  const shippingFee = useMemo(() => {
    if (!checkoutData?.data) return 0;
    return (
      (checkoutData.data.distanceFee ?? 0) +
      (checkoutData.data.weightFee ?? 0)
    );
  }, [checkoutData]);

  const totalOrderValue = checkoutData?.data?.totalFee ?? 0;

  // ================= HANDLERS =================
  const handleReceiverChange = useCallback((data: ReceiverSenderForm) => {
    setReceiverSenderData(data);
    setReceiverRegion({
      province: data.receiverRegionProvince || "",
      ward: data.receiverRegionWard || "",
    });
  }, []);

  const handleDropoffChange = useCallback((data: DropoffChangeData) => {
    setDropoffData(data);
  }, []);

  // ================= SUBMIT =================
 const handleSubmit = async (): Promise<boolean> => {
  try {
    if (!isCheckoutReady || !checkoutData || !dropoffData) return false;


    const diffHours = checkoutData.data?.estimatedDeliveryTime
      ? (new Date(checkoutData.data.estimatedDeliveryTime).getTime() - Date.now()) /
        (1000 * 60 * 60)
      : null;

    const deliveryDeadlineHours =
      diffHours !== null ? (diffHours > 0 ? Math.ceil(diffHours) : null) : null;

    const payload: CreateShipmentRequest = {
      // Sender
      senderName: receiverSenderData!.senderName,
      senderPhone: receiverSenderData!.senderPhone,
      senderAddress: receiverSenderData!.senderAddress,
      senderRegionProvince: checkoutPayload?.senderRegionProvince ?? null,
      senderRegionWard: checkoutPayload?.senderRegionWard ?? null,
      senderLatitude: senderLat,
      senderLongitude: senderLng,

      // Receiver
      receiverName: receiverSenderData!.receiverName,
      receiverPhone: receiverSenderData!.receiverPhone,
      receiverAddress: receiverSenderData!.receiverAddress,
      receiverRegionProvince: receiverRegion.province || null,
      receiverRegionWard: receiverRegion.ward || null,
      receiverLongitude: receiverSenderData!.receiverLongitude ?? 0,
      receiverLatitude: receiverSenderData!.receiverLatitude ?? 0,

      // Product
      productName: packageData!.productName,
      productType: packageData!.productType,
      productCode: packageData!.productCode,
      productImageUrl: packageData!.productImageUrl,

      // Package
      weightKg: packageData!.weightKg,
      lengthCm: packageData!.lengthCm,
      widthCm: packageData!.widthCm,
      heightCm: packageData!.heightCm,
      packageCount: packageData!.packageCount,

      // Shipping
      shippingFee,
      serviceType,

      // Declared value
      declaredValue: declareData.declaredValue,
      declaredValuePercentage: 1,
      declaredValueFee: checkoutData?.data?.declaredValueFee ?? 0,

      // Delivery
      deliveryDeadlineHours,

      // Payment
      isPaymentSender: paymentData.isPaymentSender,
      isPaymentReceiver: paymentData.isPaymentReceiver,

      // Notes & total
      notes,
      totalOrderValue,

      // Store reference
      storeShipmentCode:
        receiverSenderData!.storeShipmentCode || `ORDER_${Date.now()}`,

     dropoffMethod: dropoffData.dropoffMethod, // Sẽ là "HOME_PICKUP"
dropoffPostOfficeId:
  dropoffData.dropoffMethod === "POST_OFFICE_DROPOFF"
    ? dropoffData.dropoffPostOfficeId
    : undefined, // Thỏa mãn điều kiện => Sẽ ra undefined/null
dropoffPostOfficeCode:
  dropoffData.dropoffMethod === "POST_OFFICE_DROPOFF"
    ? dropoffData.dropoffPostOffice.code
    : undefined, // Thỏa mãn điều kiện => Sẽ ra undefined/null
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

            <DropoffMethodSection onChange={handleDropoffChange} />

            <PaymentMethod onChange={setPaymentData} />
            <DeclareGoodsSection onChange={setDeclareData} />
            <NoteChecklist value={notes} onChange={setNotes} />

            <ExtraServices
              totalFee={totalOrderValue}
              distanceFee={checkoutData?.data?.distanceFee ?? 0}
              weightFee={checkoutData?.data?.weightFee ?? 0}
              serviceFee={checkoutData?.data?.serviceFee ?? 0}
              declaredValueFee={checkoutData?.data?.declaredValueFee ?? 0}
              estimatedDeliveryTime={
                checkoutData?.data?.estimatedDeliveryTime ?? null
              }
              loading={isCalculatingFee}
            />
          </div>
        </div>

        <FooterActions onSubmit={handleSubmit} loading={isLoading} />
      </div>
    </div>
  );
}