"use client";

import { Shipment } from "../types/shipment.type";
import {
  User, MapPin, Phone, Package, Scale, Ruler, Clock, FileText,
  Tag, Truck, Store,
} from "lucide-react";

interface Props {
  shipment: Shipment;
}

function InfoRow({ label, value, icon: Icon }: { label: string; value?: string | null; icon?: React.ComponentType<{ className?: string }> }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2.5 py-2">
      {Icon && <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />}
      <div className="min-w-0 flex-1">
        <span className="text-xs text-slate-400">{label}</span>
        <p className="truncate text-sm font-medium text-slate-700">{value}</p>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-slate-100 pt-4 first-of-type:border-t-0 first-of-type:pt-0">
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</h4>
      <div className="divide-y divide-slate-50">{children}</div>
    </div>
  );
}

export default function ShipmentInfoSection({ shipment }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-6 py-4">
        <h3 className="text-sm font-semibold text-slate-700">Thông tin vận đơn</h3>
        <p className="mt-0.5 text-xs text-slate-400">
          Mã vận đơn: <span className="font-mono font-semibold text-blue-600">{shipment.trackingCode}</span>
          {shipment.storeShipmentCode && (
            <span className="ml-3">· Mã cửa hàng: <span className="font-mono">{shipment.storeShipmentCode}</span></span>
          )}
        </p>
      </div>

      <div className="px-6 py-4">
        {/* Sender */}
        <Section title="Người gửi">
          <InfoRow label="Họ tên"  value={shipment.senderName}      icon={User} />
          <InfoRow label="SĐT"     value={shipment.senderPhone}     icon={Phone} />
          <InfoRow label="Địa chỉ" value={shipment.senderAddress}   icon={MapPin} />
          {shipment.senderRegionProvince && (
            <InfoRow label="Tỉnh/TP" value={shipment.senderRegionProvince} />
          )}
          {shipment.senderRegionWard && (
            <InfoRow label="Phường/Xã" value={shipment.senderRegionWard} />
          )}
        </Section>

        {/* Receiver */}
        <Section title="Người nhận">
          <InfoRow label="Họ tên"  value={shipment.receiverName}      icon={User} />
          <InfoRow label="SĐT"     value={shipment.receiverPhone}     icon={Phone} />
          <InfoRow label="Địa chỉ" value={shipment.receiverAddress}   icon={MapPin} />
          {shipment.receiverRegionProvince && (
            <InfoRow label="Tỉnh/TP" value={shipment.receiverRegionProvince} />
          )}
          {shipment.receiverRegionWard && (
            <InfoRow label="Phường/Xã" value={shipment.receiverRegionWard} />
          )}
        </Section>

        {/* Package */}
        <Section title="Hàng hoá">
          <InfoRow label="Loại hàng"  value={shipment.productType ?? "—"}  icon={Tag} />
          <InfoRow label="Tên hàng"   value={shipment.productName ?? "—"}  icon={Package} />
          {shipment.productCode && (
            <InfoRow label="Mã sản phẩm" value={shipment.productCode} />
          )}
          <div className="flex flex-wrap gap-3 py-2">
            {shipment.weightKg && (
              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                <Scale className="h-3.5 w-3.5 text-slate-400" />
                <span>{shipment.weightKg} kg</span>
              </div>
            )}
            {(shipment.lengthCm || shipment.widthCm || shipment.heightCm) && (
              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                <Ruler className="h-3.5 w-3.5 text-slate-400" />
                <span>
                  {[
                    shipment.lengthCm && `${shipment.lengthCm}`,
                    shipment.widthCm  && `${shipment.widthCm}`,
                    shipment.heightCm && `${shipment.heightCm}`,
                  ].filter(Boolean).join(" × ")} cm
                </span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-sm text-slate-600">
              <Package className="h-3.5 w-3.5 text-slate-400" />
              <span>{shipment.packageCount ?? 1} kiện</span>
            </div>
          </div>
          {shipment.serviceType && (
            <InfoRow label="Loại dịch vụ" value={shipment.serviceType} />
          )}
        </Section>

        {/* Notes */}
        {shipment.notes && (
          <Section title="Ghi chú">
            <InfoRow label="Ghi chú" value={shipment.notes} icon={FileText} />
          </Section>
        )}

        {/* Timestamps */}
        <Section title="Thời gian">
          <InfoRow
            label="Tạo đơn"
            value={new Date(shipment.createdAt).toLocaleString("vi-VN")}
            icon={Clock}
          />
          {shipment.updatedAt && shipment.updatedAt !== shipment.createdAt && (
            <InfoRow
              label="Cập nhật"
              value={new Date(shipment.updatedAt).toLocaleString("vi-VN")}
              icon={Clock}
            />
          )}
          {shipment.deliveredAt && (
            <InfoRow
              label="Giao thành công"
              value={new Date(shipment.deliveredAt).toLocaleString("vi-VN")}
              icon={Clock}
            />
          )}
          {shipment.cancelledAt && (
            <InfoRow
              label="Huỷ lúc"
              value={new Date(shipment.cancelledAt).toLocaleString("vi-VN")}
              icon={Clock}
            />
          )}
          {shipment.cancelReason && (
            <InfoRow label="Lý do huỷ" value={shipment.cancelReason} />
          )}
          {shipment.returnInitiatedAt && (
            <InfoRow
              label="Yêu cầu hoàn"
              value={new Date(shipment.returnInitiatedAt).toLocaleString("vi-VN")}
              icon={Clock}
            />
          )}
          {shipment.returnReason && (
            <InfoRow label="Lý do hoàn" value={shipment.returnReason} />
          )}
        </Section>
      </div>
    </div>
  );
}
