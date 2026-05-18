
export const STATUSES = {
  PENDING: {
    label: "Chờ lấy",
    color: "#7F77DD",
    bg: "#EEEDFE",
    text: "#3C3489",
  },

  CONFIRMED: {
    label: "Xác nhận",
    color: "#1D9E75",
    bg: "#E1F5EE",
    text: "#085041",
  },

  PICKED_UP: {
    label: "Đã lấy",
    color: "#378ADD",
    bg: "#E6F1FB",
    text: "#0C447C",
  },

  IN_TRANSIT: {
    label: "Đang giao",
    color: "#BA7517",
    bg: "#FAEEDA",
    text: "#633806",
  },

  OUT_FOR_DELIVERY: {
    label: "Giao hôm nay",
    color: "#D85A30",
    bg: "#FAECE7",
    text: "#4A1B0C",
  },

  DELIVERED: {
    label: "Đã giao",
    color: "#639922",
    bg: "#EAF3DE",
    text: "#27500A",
  },

  FAILED: {
    label: "Thất bại",
    color: "#E24B4A",
    bg: "#FCEBEB",
    text: "#501313",
  },

  RETURNED: {
    label: "Hoàn hàng",
    color: "#D4537E",
    bg: "#FBEAF0",
    text: "#4B1528",
  },

  CANCELLED: {
    label: "Đã huỷ",
    color: "#888780",
    bg: "#F1EFE8",
    text: "#2C2C2A",
  },
};

export const PRIORITIES = {
  LOW: {
    label: "Thấp",
  },

  MEDIUM: {
    label: "Trung bình",
  },

  HIGH: {
    label: "Cao",
  },

  URGENT: {
    label: "Khẩn cấp",
  },
};

export const PRODUCT_TYPES = [
  "LIGHT",
  "MEDIUM",
  "HEAVY",
  "FRAGILE",
  "DOCUMENT",
];

export const REGIONS = [
  "Hà Nội",
  "TP.HCM",
  "Đà Nẵng",
  "Cần Thơ",
  "Huế",
  "Nha Trang",
];

export const PAGE_SIZE = 10;

export const STATUS_ORDER = [
  "PENDING",
  "CONFIRMED",
  "PICKED_UP",
  "IN_TRANSIT",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

export const TIMELINE_STEPS = [
  {
    key: "PENDING",
    label: "Đơn tạo",
    icon: "📋",
  },

  {
    key: "CONFIRMED",
    label: "Xác nhận",
    icon: "✅",
  },

  {
    key: "PICKED_UP",
    label: "Đã lấy hàng",
    icon: "📦",
  },

  {
    key: "IN_TRANSIT",
    label: "Đang vận chuyển",
    icon: "🚚",
  },

  {
    key: "OUT_FOR_DELIVERY",
    label: "Giao hôm nay",
    icon: "🏍️",
  },

  {
    key: "DELIVERED",
    label: "Giao thành công",
    icon: "🎉",
  },
];

export const SHIPPERS = [
  {
    id: "S001",

    name: "Nguyễn Tài Lộc",

    phone: "0901234567",

    rating: 4.8,

    deliveries: 1240,
  },

  {
    id: "S002",

    name: "Trần Minh Khoa",

    phone: "0912345678",

    rating: 4.6,

    deliveries: 987,
  },

  {
    id: "S003",

    name: "Lê Văn Phúc",

    phone: "0923456789",

    rating: 4.9,

    deliveries: 1560,
  },

  {
    id: "S004",

    name: "Phạm Đức Hùng",

    phone: "0934567890",

    rating: 4.5,

    deliveries: 765,
  },
];