"use client";

import SenderReceiverInfo from "@/src/components/CreateShipment/SenderReceiverInfo";
import ServiceType from "@/src/components/CreateShipment/ServiceType";
import PickupMethod from "@/src/components/CreateShipment/PickupMethod";
import PackageInfo from "@/src/components/CreateShipment/PackageInfo";
import NoteChecklist from "@/src/components/CreateShipment/NoteChecklist";
import ExtraServices from "@/src/components/CreateShipment/ExtraServices";
import FooterActions from "@/src/components/CreateShipment/FooterActions";
import Sidebar from "@/src/components/dashboard/sidebar";
import PaymentMethod from "@/src/components/CreateShipment/PaymentMethod";
import DeclareGoods from "@/src/components/CreateShipment/DeclareGoods";
import { useShipment } from "@/src/hooks/useShipment";
import { useMemo, useState, useEffect } from "react";
import { useCallback } from "react";
import { CreateShipmentRequest, PackageDataType, ReceiverSenderForm, Service } from "@/src/types/shipment";
import { useRouter } from "next/navigation";

import {
  getDeadline,
  getEstimatedDate,
  formatEstimatedDate,
} from "@/src/utils/deadline";


export default function CreateShipmentPage() {
  
// LOAD DRAFT
// =====================
const loadDraft = () => {
  try {
    const draft = localStorage.getItem("shipment_draft");
    return draft ? JSON.parse(draft) : null;
  } catch {
    return null;
  }
};

const draft = loadDraft();

// State
const [notes, setNotes] = useState<string>(draft?.notes || "");
const [serviceType, setServiceType] = useState<Service>(draft?.serviceType || "EXPRESS");
const [receiverSenderData, setReceiverSenderData] = useState<ReceiverSenderForm | null>(null);
const [packageData, setPackageData] = useState<PackageDataType | null>(draft?.packageData || null);
const [pickupRegion, setPickupRegion] = useState(draft?.pickupRegion || { province: "", ward: "" });
const [receiverRegion, setReceiverRegion] = useState(draft?.receiverRegion || { province: "", ward: "" });
const [declareData, setDeclareData] = useState(draft?.declareData || {
  declaredValue: 0,
  isDeclared: false,
  partialDelivery: false,
});

const { createShipment, isLoading } = useShipment();
const router = useRouter();
 



 


 


  // 2. Form Sendereceiver
  const handleReceiverChange = useCallback(
  (data: ReceiverSenderForm & {
    receiverProvince?: string;
    receiverWard?: string;
  }) => {
    setReceiverSenderData(data);
    setReceiverRegion({
      province: data.receiverProvince || "",
      ward: data.receiverWard || "",
    });
  },
  []
);

  const distance = useMemo(() => {
    if (!pickupRegion.province || !receiverRegion.province) return null;

    if (pickupRegion.province === receiverRegion.province) {
      if (pickupRegion.ward === receiverRegion.ward) return 5;
      return 15;
    }

    return 40;
  }, [pickupRegion, receiverRegion]);

  // =====================
  // DEADLINE
  // =====================
  const deadline = useMemo(() => {
    if (!distance) return null;
    return getDeadline(serviceType, distance);
  }, [serviceType, distance]);

  const estimatedDate = useMemo(() => {
    if (!deadline) return null;
    return getEstimatedDate(deadline);
  }, [deadline]);


  const handleSaveDraft = () => {
    localStorage.setItem(
      "shipment_draft",
      JSON.stringify({
        notes,
        serviceType,
        packageData,
        pickupRegion,
        receiverRegion,
        declareData,
      })
    );

    console.log("💾 Saved draft");
  };


  const handleReset = () => {
    setNotes("");
    setServiceType("EXPRESS");
    setPackageData({
      weightKg: 0,
      volumetricWeight: 0,
      chargeableWeight: 0,
      packageCount: 0,
      cargoType: "GOODS",
      productName: "",
      lengthCm: 0,
      widthCm: 0,
      heightCm: 0,
    });
    setPickupRegion({ province: "", ward: "" });
    setReceiverRegion({ province: "", ward: "" });
    setDeclareData({
      declaredValue: 0,
      isDeclared: false,
      partialDelivery: false,
    });

    localStorage.removeItem("shipment_draft");
  };

  
 const handleSubmit = async () => {
  try {
    const payload: CreateShipmentRequest = {
      // sender
      senderName: receiverSenderData?.senderName || "",
      senderPhone: receiverSenderData?.senderPhone || "",
      senderAddress: receiverSenderData?.senderAddress || "",
      senderRegionProvince: pickupRegion.province,
      senderRegionWard: pickupRegion.ward,

      // receiver
      receiverName: receiverSenderData?.receiverName || "",
      receiverPhone: receiverSenderData?.receiverPhone || "",
      receiverAddress: receiverSenderData?.receiverAddress || "",
      receiverRegionProvince: receiverRegion.province,
      receiverRegionWard: receiverRegion.ward,

      // product
      productName: packageData?.productName || "",
      packageCount: packageData?.packageCount || 1,
      cargoType: packageData?.cargoType || "GOODS",

      lengthCm: packageData?.lengthCm || 0,
      widthCm: packageData?.widthCm || 0,
      heightCm: packageData?.heightCm || 0,
      weightKg: packageData?.weightKg || 0,

      shippingFee: 0, 

      serviceType,

      declaredValue: declareData.declaredValue,
      declaredValuePercentage: 0.01,
      declaredValueFee: Math.floor(declareData.declaredValue * 0.01),

      deliveryDeadlineHours: deadline || 0,
      partialDelivery: declareData.partialDelivery,

      notes,

      isPaymentSender: false,
      isPaymentReceiver: true,

      storeShipmentCode: `ORDER_${Date.now()}`,
    };

    await createShipment(payload);

    localStorage.removeItem("shipment_draft");
    router.push("/dashboard");
    console.log("✅ Create shipment success");
  } catch (err) {
    console.error("❌ Create shipment error:", err);
  }
};

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <div className="flex-1 p-6 space-y-6">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <h1 className="text-xl font-bold">Tạo đơn vận chuyển</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT */}
          <div className="space-y-6">
            <SenderReceiverInfo onChange={handleReceiverChange} />
            <PackageInfo onChange={setPackageData} />
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            <ServiceType
              onChange={({ serviceType }) => setServiceType(serviceType)}
            />

            <PickupMethod
              onChange={(data) =>
                setPickupRegion({
                  province: data.pickupProvince || "",
                  ward: data.pickupWard || "",
                })
              }
            />

            <PaymentMethod />

            <DeclareGoods onChange={setDeclareData} />

            <NoteChecklist value={notes} onChange={setNotes} />

            <ExtraServices
              serviceType={serviceType}
              weightKg={packageData?.chargeableWeight || 0}
              distance={distance || 0}
              declaredValue={declareData.declaredValue}
              isDeclared={declareData.isDeclared}
            />

            {/* ETA */}
            {estimatedDate && (
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <p className="text-sm text-gray-500">
                  Thời gian giao dự kiến
                </p>

                <p className="text-lg font-bold text-red-500">
                  {formatEstimatedDate(estimatedDate)}
                </p>
              </div>
            )}
          </div>
        </div>

        <FooterActions
          onReset={handleReset}
          onSaveDraft={handleSaveDraft}
          onSubmit={handleSubmit}
          loading={isLoading("createShipment")} 
        />
      </div>
    </div>
  );
}