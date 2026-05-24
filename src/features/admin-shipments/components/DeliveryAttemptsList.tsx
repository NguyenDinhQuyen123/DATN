"use client";

import { DeliveryAttempt } from "../types/shipment.type";
import {
  CheckCircle, XCircle, Camera, Pen, MapPin, Phone,
  Clock, User,
} from "lucide-react";

interface Props {
  attempts: DeliveryAttempt[];
}

function AttemptCard({ attempt, index }: { attempt: DeliveryAttempt; index: number }) {
  const isSuccess = attempt.isSuccess;

  return (
    <div
      className={`relative rounded-xl border p-4 ${
        isSuccess
          ? "border-emerald-200 bg-emerald-50/40"
          : "border-red-200 bg-red-50/40"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
              isSuccess ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
            }`}
          >
            {index}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isSuccess
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {isSuccess ? (
              <><CheckCircle className="h-3 w-3" /> Giao thành công</>
            ) : (
              <><XCircle className="h-3 w-3" /> Giao thất bại</>
            )}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <Clock className="h-3 w-3" />
          <span>{new Date(attempt.attemptedAt).toLocaleString("vi-VN")}</span>
        </div>
      </div>

      {/* Delivery staff */}
      <div className="mt-3 flex items-center gap-2">
        <User className="h-3.5 w-3.5 text-slate-400" />
        <span className="text-sm text-slate-600">
          {attempt.deliveryStaffName ?? attempt.deliveryStaffId}
        </span>
        {attempt.deliveryStaffPhone && (
          <a
            href={`tel:${attempt.deliveryStaffPhone}`}
            className="ml-1 flex items-center gap-0.5 text-xs text-blue-600 hover:underline"
          >
            <Phone className="h-3 w-3" />
            {attempt.deliveryStaffPhone}
          </a>
        )}
      </div>

      {/* Success details */}
      {isSuccess && (
        <div className="mt-3 space-y-1.5">
          {attempt.signedByName && (
            <div className="flex items-center gap-1.5 text-sm text-slate-600">
              <Pen className="h-3 w-3 text-slate-400" />
              <span>Ký nhận: <span className="font-medium">{attempt.signedByName}</span></span>
            </div>
          )}
          {attempt.signedAt && (
            <div className="flex items-center gap-1.5 text-sm text-slate-600">
              <Clock className="h-3 w-3 text-slate-400" />
              <span>Lúc: {new Date(attempt.signedAt).toLocaleString("vi-VN")}</span>
            </div>
          )}
          {attempt.deliveryNote && (
            <p className="text-xs italic text-slate-500">"{attempt.deliveryNote}"</p>
          )}
        </div>
      )}

      {/* Failure details */}
      {!isSuccess && (
        <div className="mt-3 space-y-1.5">
          {attempt.failReason && (
            <div className="flex items-start gap-1.5 text-sm text-red-700">
              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <div>
                <span className="font-medium">Lý do: </span>
                <span>{attempt.failReason}</span>
              </div>
            </div>
          )}
          {attempt.failNote && (
            <p className="text-xs italic text-red-600">"{attempt.failNote}"</p>
          )}
          {attempt.locationDescription && (
            <div className="flex items-start gap-1.5 text-sm text-slate-600">
              <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-slate-400" />
              <span>{attempt.locationDescription}</span>
            </div>
          )}
          {attempt.latitude != null && attempt.longitude != null && (
            <p className="text-xs text-slate-400">
              Tọa độ: {attempt.latitude.toFixed(5)}, {attempt.longitude.toFixed(5)}
            </p>
          )}
        </div>
      )}

      {/* Photos */}
      {(attempt.deliveryPhotoUrls.length > 0 || attempt.failPhotoUrls.length > 0) && (
        <div className="mt-3">
          <div className="mb-1.5 flex items-center gap-1 text-xs text-slate-400">
            <Camera className="h-3 w-3" />
            <span>Hình ảnh</span>
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {[...attempt.deliveryPhotoUrls, ...attempt.failPhotoUrls].map((url, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                <img
                  src={url}
                  alt={`Delivery photo ${i + 1}`}
                  className="h-16 w-16 rounded-lg border border-slate-200 object-cover hover:opacity-80 transition"
                />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Signatures */}
      {attempt.signatureUrls.length > 0 && (
        <div className="mt-3">
          <div className="mb-1.5 flex items-center gap-1 text-xs text-slate-400">
            <Pen className="h-3 w-3" />
            <span>Chữ ký</span>
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {attempt.signatureUrls.map((url, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                <img
                  src={url}
                  alt={`Signature ${i + 1}`}
                  className="h-16 rounded-lg border border-slate-200 bg-white object-contain hover:opacity-80 transition"
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function DeliveryAttemptsList({ attempts }: Props) {
  const sorted = [...attempts].sort(
    (a, b) => new Date(b.attemptedAt).getTime() - new Date(a.attemptedAt).getTime()
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-700">Lịch sử giao hàng</h3>
            <p className="mt-0.5 text-xs text-slate-400">
              {attempts.length} lần giao · {attempts.filter(a => a.isSuccess).length} thành công
            </p>
          </div>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            attempts.some(a => a.isSuccess)
              ? "bg-emerald-100 text-emerald-700"
              : "bg-red-100 text-red-700"
          }`}>
            {attempts.some(a => a.isSuccess) ? "Đã giao" : "Chưa giao được"}
          </span>
        </div>
      </div>
      <div className="space-y-3 px-6 py-4">
        {sorted.map((attempt, i) => (
          <AttemptCard key={attempt.id} attempt={attempt} index={attempts.length - i} />
        ))}
      </div>
    </div>
  );
}
