"use client";

type Props = {
  totalFee?: number;
  distanceFee?: number;
  weightFee?: number;
  serviceFee?: number;
  declaredValueFee?: number;
  deliveryDeadlineHours?: number | null;
  loading?: boolean;
};

export default function ExtraServices({
  totalFee = 0,
  distanceFee = 0,
  weightFee = 0,
  serviceFee = 0,
  declaredValueFee = 0,
  deliveryDeadlineHours = null,
}: Props) {
  // Làm tròn xuống và format tiền VNĐ
  const formatMoney = (v: number) =>
    Math.floor(v).toLocaleString("vi-VN");

  const shippingFee = distanceFee + weightFee;

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm space-y-3">
      {/* SHIPPING FEE */}
      <div className="flex justify-between">
        <span className="font-semibold">Phí vận chuyển</span>
        <b>{formatMoney(shippingFee)} VND</b>
      </div>

      {/* SERVICE + DECLARED */}
      <div className="flex justify-between text-sm">
        <span>Phí dịch vụ</span>
        <span>{formatMoney(serviceFee)} VND</span>
      </div>

      <div className="flex justify-between text-sm">
        <span>Phí khai giá</span>
        <span>{formatMoney(declaredValueFee)} VND</span>
      </div>

      <hr />

      {/* TOTAL */}
      <div className="flex justify-between">
        <span className="font-semibold">Tổng phí</span>
        <b className="text-blue-600">
          {formatMoney(totalFee)} VND
        </b>
      </div>

      {/* DEADLINE */}
      {/* 
      <div className="flex justify-between">
        <span>Thời gian giao</span>
        <b>
          {deliveryDeadlineHours !== null
            ? `${deliveryDeadlineHours} giờ`
            : "Chưa xác định"}
        </b>
      </div> 
      */}
    </div>
  );
}