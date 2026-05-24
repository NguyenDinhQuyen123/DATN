// ─── Enums / Literals ────────────────────────────────────────────────────────

export type ShipmentStatus =
  | "PENDING"       // Chờ lấy hàng
  | "PICKED_UP"     // Đã lấy hàng
  | "IN_TRANSIT"    // Đang vận chuyển
  | "AT_POST"       // Tại bưu cục
  | "DELIVERING"    // Đang giao
  | "DELIVERED"     // Đã giao
  | "FAILED"        // Giao thất bại
  | "RETURNED"      // Hoàn hàng
  | "CANCELLED";    // Đã huỷ

export type ShipmentPriority = "STANDARD" | "EXPRESS" | "URGENT";

export type ShipmentType =
  | "DOCUMENT"    // Tài liệu
  | "PARCEL"      // Bưu kiện
  | "FRAGILE"     // Dễ vỡ
  | "BULKY"       // Hàng cồng kềnh
  | "FOOD"        // Thực phẩm
  | "ELECTRONICS"; // Điện tử

// ─── Sub-models ───────────────────────────────────────────────────────────────

export interface Shipper {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  rating: number;       // 1–5
  deliveries: number;   // tổng đơn đã giao
}

export interface ShipmentTimeline {
  status: ShipmentStatus;
  note: string;
  location: string;
  createdAt: string;
}

// ─── Main model ───────────────────────────────────────────────────────────────

export interface Shipment {
  id: string;
  trackingCode: string;

  // Parties
  customer: string;
  customerId: string;
  sender: string;
  senderPhone: string;
  senderAddr: string;
  receiver: string;
  receiverPhone: string;
  receiverAddr: string;

  // Shipper
  shipper: Shipper | null;

  // Classification
  region: string;
  type: ShipmentType;
  status: ShipmentStatus;
  priority: ShipmentPriority;

  // Cargo
  weight: number;    // kg
  width?: number;    // cm
  height?: number;   // cm
  length?: number;   // cm

  // Financials
  fee: number;         // phí vận chuyển (VNĐ)
  codAmount?: number;  // tiền thu hộ COD

  // Meta
  notes?: string;
  postOfficeId?: string;
  postOfficeName?: string;
  estimatedAt?: string;  // dự kiến giao
  deliveredAt?: string;  // thực tế giao
  createdAt: string;
  updatedAt: string;

  timeline: ShipmentTimeline[];
}

// ─── DTOs ────────────────────────────────────────────────────────────────────

export interface CreateShipmentDto {
  customer: string;
  customerId?: string;
  sender: string;
  senderPhone: string;
  senderAddr: string;
  receiver: string;
  receiverPhone: string;
  receiverAddr: string;
  region: string;
  type: ShipmentType;
  priority: ShipmentPriority;
  weight: number;
  width?: number;
  height?: number;
  length?: number;
  fee: number;
  codAmount?: number;
  notes?: string;
  shipperId?: string;
  postOfficeId?: string;
}

export interface UpdateShipmentDto extends Partial<CreateShipmentDto> {
  status?: ShipmentStatus;
}

export interface GetShipmentsParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: ShipmentStatus | "";
  priority?: ShipmentPriority | "";
  type?: ShipmentType | "";
  region?: string;
}

// ─── API ─────────────────────────────────────────────────────────────────────

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: Pagination;
  message?: string;
}

// ─── UI config ───────────────────────────────────────────────────────────────

export interface ShipmentStatusConfig {
  label: string;
  dot: string;
  bg: string;
  text: string;
  border: string;
}