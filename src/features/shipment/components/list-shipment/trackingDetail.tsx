"use client";

import React from "react";
import { Shipment } from "../../types/shipment.type";

type Props = {
  shipment: Shipment;
};

const formatDate = (d?: string) =>
  d ? new Date(d).toLocaleString("vi-VN") : "-";

const Card = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="bg-white rounded-xl shadow p-5">
    <h2 className="font-semibold mb-3">{title}</h2>
    {children}
  </div>
);

export default function TrackingDetail({ shipment }: Props) {
  if (!shipment) return null;

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h1 className="text-xl font-bold">
          {shipment.trackingCode}
        </h1>
        <p className="text-gray-500">
          {shipment.statusDisplayName} • {shipment.serviceType}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LEFT */}
        <div className="md:col-span-2 space-y-6">
          {/* SENDER / RECEIVER */}
          <Card title="Thông tin gửi - nhận">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-medium">Người gửi</p>
                <p>{shipment.senderName}</p>
                <p>{shipment.senderPhone}</p>
                <p className="text-gray-500">{shipment.senderAddress}</p>
              </div>

              <div>
                <p className="font-medium">Người nhận</p>
                <p>{shipment.receiverName}</p>
                <p>{shipment.receiverPhone}</p>
                <p className="text-gray-500">{shipment.receiverAddress}</p>
              </div>
            </div>
          </Card>

          {/* PRODUCT */}
          <Card title="Sản phẩm">
            <div className="text-sm grid grid-cols-2 gap-2">
              <p><b>Tên:</b> {shipment.productName}</p>
              <p><b>Mã:</b> {shipment.productCode}</p>
              <p><b>Loại:</b> {shipment.productType}</p>
              <p><b>Số kiện:</b> {shipment.packageCount}</p>
              <p>
                <b>Kích thước:</b>{" "}
                {shipment.lengthCm} x {shipment.widthCm} x {shipment.heightCm}
              </p>
              <p><b>Khối lượng:</b> {shipment.weightKg} kg</p>
            </div>
          </Card>

          {/* TRACKING LOGS */}
          <Card title="Lịch sử vận đơn">
            <div className="space-y-3">
              {shipment.trackingLogs?.map((log) => (
                <div key={log.id} className="border-l-4 pl-3 border-blue-400">
                  <p className="font-medium">{log.toStatus}</p>
                  <p className="text-xs text-gray-500">{log.note}</p>
                  <p className="text-xs text-gray-400">
                    {formatDate(log.createdAt)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          {/* PAYMENT */}
          <Card title="Thanh toán">
            <div className="text-sm space-y-1">
              <p>
                <b>Phí ship:</b>{" "}
                {shipment.shippingFee?.toLocaleString()} đ
              </p>
              <p>
                <b>COD:</b>{" "}
                {shipment.totalOrderValue?.toLocaleString()} đ
              </p>
              <p>
                <b>Giá trị khai báo:</b>{" "}
                {shipment.declaredValue?.toLocaleString()} đ
              </p>
              <p>
                <b>Phí bảo hiểm:</b>{" "}
                {shipment.declaredValueFee?.toLocaleString()} đ
              </p>

              <hr className="my-2" />

              <p className="font-bold text-green-600">
                Tổng: {shipment.totalOrderValue?.toLocaleString()} đ
              </p>
            </div>
          </Card>

          {/* STATUS */}
          <Card title="Trạng thái">
            <p className="text-sm">
              {shipment.statusDisplayName}
            </p>
            <p className="text-xs text-gray-500">
              Code: {shipment.status}
            </p>
          </Card>

          {/* DATES */}
          <Card title="Thời gian">
            <div className="text-sm space-y-1">
              <p>Tạo: {formatDate(shipment.createdAt)}</p>
              <p>Hạn: {formatDate(shipment.deliveryDeadline || "")}</p>
              <p>Cập nhật: {formatDate(shipment.updatedAt || "")}</p>
            </div>
          </Card>


          {/* DOCUMENT */}
          <Card title="Tài liệu">
            <a
              className="text-blue-600 underline text-sm"
              href={shipment.shipmentLabelUrl}
              target="_blank"
            >
              Xem PDF vận đơn
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
}