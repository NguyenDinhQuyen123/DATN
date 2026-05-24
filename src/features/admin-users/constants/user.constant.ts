import { UserRole, UserStatus } from "../types/user.type";

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  SUPER_ADMIN:      "Super Admin",
  ADMIN:            "Admin",
  MANAGER:          "Manager",
  CUSTOMER_SUPPORT: "CS",
  SHIPPER:          "Shipper",
  CUSTOMER:         "Customer",
};

export const USER_ROLE_COLORS: Record<UserRole, { bg: string; text: string; border: string }> = {
  SUPER_ADMIN:      { bg: "bg-purple-100", text: "text-purple-800", border: "border-purple-200" },
  ADMIN:            { bg: "bg-red-100",    text: "text-red-700",    border: "border-red-200"    },
  MANAGER:          { bg: "bg-blue-100",   text: "text-blue-700",   border: "border-blue-200"   },
  CUSTOMER_SUPPORT: { bg: "bg-cyan-100",   text: "text-cyan-700",   border: "border-cyan-200"   },
  SHIPPER:          { bg: "bg-amber-100",  text: "text-amber-700",  border: "border-amber-200"  },
  CUSTOMER:         { bg: "bg-green-100",  text: "text-green-700",  border: "border-green-200"  },
};

export const USER_STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE:    "Hoạt động",
  BLOCKED:   "Bị khoá",
  SUSPENDED: "Tạm khoá",
  PENDING:   "Chờ xác minh",
  DELETED:   "Đã xoá",
};

export const USER_STATUS_COLORS: Record<UserStatus, { bg: string; text: string; dot: string }> = {
  ACTIVE:    { bg: "bg-green-50",  text: "text-green-700",  dot: "bg-green-500"  },
  BLOCKED:   { bg: "bg-red-50",    text: "text-red-700",    dot: "bg-red-500"    },
  SUSPENDED: { bg: "bg-amber-50",  text: "text-amber-700",  dot: "bg-amber-500"  },
  PENDING:   { bg: "bg-blue-50",   text: "text-blue-700",   dot: "bg-blue-400"   },
  DELETED:   { bg: "bg-slate-100", text: "text-slate-500",  dot: "bg-slate-400"  },
};

export const USER_ROLES: UserRole[] = [
  "SUPER_ADMIN", "ADMIN", "MANAGER", "CUSTOMER_SUPPORT", "SHIPPER", "CUSTOMER",
];

export const USER_STATUSES: UserStatus[] = [
  "ACTIVE", "BLOCKED", "SUSPENDED", "PENDING", "DELETED",
];