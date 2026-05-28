"use client";

import React from "react";
import ShipmentTimeline from "@/src/features/admin-shipments/components/ShipmentTimeline";
import ShipmentRouteCard from "@/src/features/shipment/components/ShipmentRouteCard";
import DriverTrackingMap from "@/src/features/shipment/components/DriverTrackingMap";
import { Shipment } from "../../types/shipment.type";

const isActiveDeliveryStatus = (status?: string): boolean => {
  if (!status) return false;
  const s = status.toLowerCase();
  return (
    s.includes('transit') ||
    s.includes('delivery') ||
    s.includes('shipping') ||
    s.includes('đang')
  );
};

type Props = {
  shipment: Shipment;
};

const formatDate = (d?: string) =>
  d ? new Date(d).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" }) : "-";

const getStatusStyles = (status?: string) => {
  const s = status?.toLowerCase() || "";
  if (s.includes("thành công") || s.includes("delivered") || s.includes("success")) {
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  }
  if (s.includes("hủy") || s.includes("cancel")) {
    return "bg-rose-50 text-rose-700 border-rose-200";
  }
  if (s.includes("đang") || s.includes("shipping") || s.includes("delivering")) {
    return "bg-amber-50 text-amber-700 border-amber-200";
  }
  return "bg-blue-50 text-blue-700 border-blue-200";
};

const Card = ({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 p-6">
    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-50">
      {icon && <span className="text-gray-500">{icon}</span>}
      <h2 className="font-bold text-gray-800 text-base">{title}</h2>
    </div>
    {children}
  </div>
);

const InfoRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0 text-sm">
    <span className="text-gray-500 font-medium">{label}</span>
    <span className="text-gray-900 font-semibold text-right">{value || "-"}</span>
  </div>
);

export default function TrackingDetail({ shipment }: Props) {
  if (!shipment) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-gray-400">
        <p>Không tìm thấy thông tin vận đơn</p>
      </div>
    );
  }

  const statusStyle = getStatusStyles(shipment.statusDisplayName || shipment.status);

  return (
    <div className="p-4 md:p-8 space-y-6 bg-[#f8fafc] min-h-screen font-sans text-gray-600 antialiased">
      {/* HEADER SECTION */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Mã vận đơn
          </div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            {shipment.trackingCode}
          </h1>
          <p className="text-sm text-gray-400 font-medium">
            Dịch vụ: <span className="text-gray-600 font-semibold">{shipment.serviceType}</span>
          </p>
        </div>

        <div className="flex items-center">
          <span className={`px-4 py-2 rounded-full text-sm font-bold border ${statusStyle} shadow-sm`}>
            {shipment.statusDisplayName || shipment.status}
          </span>
        </div>
      </div>

      {/* LIVE DRIVER TRACKING MAP — shown only for active delivery statuses */}
      {isActiveDeliveryStatus(shipment.status) && shipment.receiverLatitude != null && shipment.receiverLongitude != null && (
        <DriverTrackingMap
          shipmentId={shipment.id}
          driverId={shipment.assignedTo}
          driverName={shipment.assignedDriverName}
          driverPhone={shipment.assignedDriverPhone}
          receiverLat={shipment.receiverLatitude}
          receiverLng={shipment.receiverLongitude}
          receiverAddress={shipment.receiverAddress}
          initialDriverLat={shipment.driverLatitude}
          initialDriverLng={shipment.driverLongitude}
          hasActiveStatus={isActiveDeliveryStatus(shipment.status)}
        />
      )}

      {/* SHIPMENT TIMELINE — reused component */}
      <ShipmentTimeline shipment={shipment} />

      {/* ROUTE — shipment route legs */}
      {shipment.routes && shipment.routes.length > 0 && (
        <ShipmentRouteCard routes={shipment.routes} />
      )}

      {/* MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

        {/* LEFT COLUMN (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">

          {/* SENDER / RECEIVER INFO */}
          <Card
            title="Thông tin gửi & nhận"
            icon={
              <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
              <div className="hidden md:block absolute left-1/2 top-4 bottom-4 border-l border-dashed border-gray-200 -translate-x-1/2" />

              {/* Sender */}
              <div className="space-y-2 relative pl-4 border-l-2 border-indigo-500">
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Người gửi</div>
                <div className="text-base font-bold text-gray-900">{shipment.senderName}</div>
                <div className="text-sm font-medium text-gray-700">{shipment.senderPhone}</div>
                <div className="text-sm text-gray-400 bg-gray-50 p-2.5 rounded-lg mt-1">{shipment.senderAddress}</div>
              </div>

              {/* Receiver */}
              <div className="space-y-2 relative pl-4 border-l-2 border-emerald-500">
                <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Người nhận</div>
                <div className="text-base font-bold text-gray-900">{shipment.receiverName}</div>
                <div className="text-sm font-medium text-gray-700">{shipment.receiverPhone}</div>
                <div className="text-sm text-gray-400 bg-gray-50 p-2.5 rounded-lg mt-1">{shipment.receiverAddress}</div>
              </div>
            </div>
          </Card>

          {/* PRODUCT DETAILS */}
          <Card
            title="Thông tin kiện hàng"
            icon={
              <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 bg-gray-50/50 p-4 rounded-xl border border-gray-100">
              <InfoRow label="Tên sản phẩm" value={shipment.productName} />
              <InfoRow label="Mã sản phẩm" value={shipment.productCode} />
              <InfoRow label="Loại sản phẩm" value={shipment.productType} />
              <InfoRow label="Số lượng kiện" value={shipment.packageCount ? `${shipment.packageCount} kiện` : null} />
              <InfoRow label="Khối lượng" value={shipment.weightKg ? `${shipment.weightKg} kg` : null} />
              <InfoRow
                label="Kích thước (DxRxC)"
                value={shipment.lengthCm ? `${shipment.lengthCm} x ${shipment.widthCm} x ${shipment.heightCm} cm` : null}
              />
            </div>
          </Card>
        </div>

        {/* RIGHT COLUMN (1/3 width) */}
        <div className="space-y-6">

          {/* PAYMENT DETAILS */}
          <Card
            title="Chi tiết thanh toán"
            icon={
              <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          >
            <div className="space-y-1">
              <InfoRow label="Phí vận chuyển" value={`${shipment.shippingFee?.toLocaleString() || 0} đ`} />
              <InfoRow label="Tiền thu hộ (COD)" value={`${shipment.totalOrderValue?.toLocaleString() || 0} đ`} />
              <InfoRow label="Phí bảo hiểm" value={`${shipment.declaredValueFee?.toLocaleString() || 0} đ`} />

              <div className="pt-4 mt-2 border-t border-gray-100 flex justify-between items-center bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                <span className="font-bold text-gray-700 text-sm">Tổng cộng tiền COD:</span>
                <span className="font-black text-emerald-600 text-lg">
                  {shipment.codAmount?.toLocaleString() || 0} đ
                </span>
              </div>
            </div>
          </Card>

          {/* TIMING DETAILS */}
          <Card
            title="Mốc thời gian"
            icon={
              <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            }
          >
            <div className="space-y-1">
              <InfoRow label="Thời gian tạo đơn" value={formatDate(shipment.createdAt)} />
              <InfoRow
                label="Hạn giao hàng"
                value={shipment.deliveryDeadline ? new Date(shipment.deliveryDeadline).toLocaleDateString("vi-VN") : "-"}
              />
              <InfoRow label="Cập nhật gần nhất" value={formatDate(shipment.updatedAt || "")} />
            </div>
          </Card>

          {/* DOCUMENTS & LABEL */}
          <Card
            title="Tài liệu đính kèm"
            icon={
              <svg className="w-5 h-5 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          >
            {shipment.shipmentLabelUrl ? (
              <a
                className="flex items-center justify-center gap-2 w-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-sm py-3 px-4 rounded-xl transition-all border border-rose-200 text-center"
                href={shipment.shipmentLabelUrl}
                target="_blank"
                rel="noreferrer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Xem PDF Vận Đơn
              </a>
            ) : (
              <p className="text-sm text-gray-400 italic">Không có tài liệu đính kèm.</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}