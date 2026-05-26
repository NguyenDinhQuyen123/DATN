

export type ShipmentStatus =
  | "ALL"
  | "CREATED"
  | "COLLECTED"
  | "TRANSPORTING"
  | "ARRIVED"
  | "RECEIVED"
  | "IN_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "FAILED_DELIVERY"
  | "RETURN_INITIATED"
  | "RETURNING"
  | "RETURN_COMPLETED"
  | "RETURNED"
  | "CANCELLED";

export type StatusCounts = {
  ALL: number;
  CREATED: number;
  COLLECTED: number;

  TRANSPORTING: number;
  ARRIVED: number;

  RECEIVED: number;
  IN_TRANSIT: number;

  OUT_FOR_DELIVERY: number;
  DELIVERED: number;

  FAILED_DELIVERY: number;

  RETURN_INITIATED: number;
  RETURNING: number;
  RETURN_COMPLETED: number;

  RETURNED: number;
  CANCELLED: number;
};

export type TabKey = ShipmentStatus | "ALL";

export const TABS: readonly {
  label: string;
  value: ShipmentStatus ;
  key: TabKey;
}[] = [
  { label: "Tất cả", value: "ALL", key: "ALL" },
  { label: "Đã tạo đơn", value: "CREATED", key: "CREATED" },
  { label: "Đã lấy hàng", value: "COLLECTED", key: "COLLECTED" },

  { label: "Đang vận chuyển", value: "TRANSPORTING", key: "TRANSPORTING" },
  { label: "Đã đến bưu cục", value: "ARRIVED", key: "ARRIVED" },

  { label: "Đã nhận hàng", value: "RECEIVED", key: "RECEIVED" },
  { label: "Đang trung chuyển", value: "IN_TRANSIT", key: "IN_TRANSIT" },

  { label: "Đang giao hàng", value: "OUT_FOR_DELIVERY", key: "OUT_FOR_DELIVERY" },
  { label: "Giao thành công", value: "DELIVERED", key: "DELIVERED" },

  { label: "Giao thất bại", value: "FAILED_DELIVERY", key: "FAILED_DELIVERY" },

  { label: "Hoàn hàng (khởi tạo)", value: "RETURN_INITIATED", key: "RETURN_INITIATED" },
  { label: "Đang hoàn hàng", value: "RETURNING", key: "RETURNING" },
  { label: "Hoàn hàng xong", value: "RETURN_COMPLETED", key: "RETURN_COMPLETED" },

  { label: "Đã hoàn trả", value: "RETURNED", key: "RETURNED" },
  { label: "Đã huỷ", value: "CANCELLED", key: "CANCELLED" },
] as const;

export const SHIPMENT_STATUS_LIST = [
  "ALL",
  "CREATED",
  "COLLECTED",
  "TRANSPORTING",
  "ARRIVED",
  "RECEIVED",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "FAILED_DELIVERY",
  "RETURN_INITIATED",
  "RETURNING",
  "RETURN_COMPLETED",
  "RETURNED",
  "CANCELLED",
] as const;
export type StatusMeta = {
  label: string;
  className: string;
};

export const STATUS_MAP: Record<ShipmentStatus, StatusMeta> = {
  ALL: {
    label: "Tất cả",
    className: "bg-gray-100 text-gray-700",
  },
  CREATED: {
    label: "Đã tạo đơn",
    className: "bg-gray-100 text-gray-700",
  },

  COLLECTED: {
    label: "Đã lấy hàng",
    className: "bg-cyan-100 text-cyan-700",
  },

  TRANSPORTING: {
    label: "Đang vận chuyển",
    className: "bg-indigo-100 text-indigo-700",
  },

  ARRIVED: {
    label: "Đã đến bưu cục",
    className: "bg-purple-100 text-purple-700",
  },

  RECEIVED: {
    label: "Đã nhập kho",
    className: "bg-blue-100 text-blue-700",
  },

  IN_TRANSIT: {
    label: "Đang trung chuyển",
    className: "bg-sky-100 text-sky-700",
  },

  OUT_FOR_DELIVERY: {
    label: "Đang giao hàng",
    className: "bg-yellow-100 text-yellow-700",
  },

  DELIVERED: {
    label: "Đã giao hàng",
    className: "bg-green-100 text-green-700",
  },

  FAILED_DELIVERY: {
    label: "Giao thất bại",
    className: "bg-red-100 text-red-700",
  },

  RETURN_INITIATED: {
    label: "Khởi tạo hoàn hàng",
    className: "bg-orange-100 text-orange-700",
  },

  RETURNING: {
    label: "Đang hoàn hàng",
    className: "bg-orange-200 text-orange-800",
  },

  RETURN_COMPLETED: {
    label: "Hoàn hàng xong",
    className: "bg-orange-300 text-orange-900",
  },

  RETURNED: {
    label: "Đã hoàn trả",
    className: "bg-orange-500 text-white",
  },

  CANCELLED: {
    label: "Đã huỷ",
    className: "bg-gray-400 text-white",
  },
};