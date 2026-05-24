// ============================================================================
// Confirm dialog utilities for shipment actions — wraps SweetAlert2.
// ============================================================================

import Swal from "sweetalert2";

/** Generic success toast */
function showSuccess(title: string, message: string): void {
  Swal.fire({ title, text: message, icon: "success", timer: 2000, showConfirmButton: false });
}

/** Generic error toast */
function showError(title: string, message: string): void {
  Swal.fire({ title, text: message, icon: "error", confirmButtonColor: "#ef4444" });
}

/** Confirm assign driver dialog. Returns the driver name for display in the success message. */
export async function confirmAssign(
  driverName: string,
  trackingCode: string,
): Promise<boolean> {
  const result = await Swal.fire({
    title: "Xác nhận phân công",
    text: `Phân công tài xế "${driverName}" cho vận đơn ${trackingCode}?`,
    icon: "question",
    width: 440,
    showCancelButton: true,
    confirmButtonColor: "#2563eb",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Phân công",
    cancelButtonText: "Huỷ",
  });
  return result.isConfirmed;
}

/** Confirm unassign driver dialog. */
export async function confirmUnassign(
  trackingCode: string,
): Promise<boolean> {
  const result = await Swal.fire({
    title: "Xác nhận huỷ phân công",
    text: `Huỷ phân công tài xế cho vận đơn ${trackingCode}? Tài xế hiện tại sẽ bị gỡ khỏi đơn hàng.`,
    icon: "warning",
    width: 440,
    showCancelButton: true,
    confirmButtonColor: "#d97706",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Huỷ phân công",
    cancelButtonText: "Không",
  });
  return result.isConfirmed;
}

/** Confirm reassign driver dialog. */
export async function confirmReassign(
  oldDriverName: string,
  newDriverName: string,
  trackingCode: string,
): Promise<boolean> {
  const result = await Swal.fire({
    title: "Xác nhận chuyển giao",
    text: `Chuyển vận đơn ${trackingCode} từ "${oldDriverName}" sang "${newDriverName}"?`,
    icon: "question",
    width: 460,
    showCancelButton: true,
    confirmButtonColor: "#7c3aed",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Chuyển giao",
    cancelButtonText: "Huỷ",
  });
  return result.isConfirmed;
}

/** Confirm auto-dispatch dialog. */
export async function confirmDispatch(
  trackingCode: string,
): Promise<boolean> {
  const result = await Swal.fire({
    title: "Tự động điều phối",
    text: `Hệ thống sẽ tự động tìm tài xế phù hợp cho vận đơn ${trackingCode}. Tiếp tục?`,
    icon: "info",
    width: 440,
    showCancelButton: true,
    confirmButtonColor: "#059669",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Điều phối",
    cancelButtonText: "Huỷ",
  });
  return result.isConfirmed;
}

/** Prompt for cancel reason before cancelling. */
export async function promptCancel(
  trackingCode: string,
): Promise<{ confirmed: boolean; reason?: string }> {
  const result = await Swal.fire({
    title: "Huỷ vận đơn",
    text: `Nhập lý do huỷ cho vận đơn ${trackingCode} (không bắt buộc):`,
    icon: "warning",
    width: 440,
    input: "text",
    inputPlaceholder: "VD: Khách hàng yêu cầu huỷ...",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Huỷ vận đơn",
    cancelButtonText: "Không huỷ",
  });
  return { confirmed: result.isConfirmed, reason: result.value as string | undefined };
}

// Success / error callbacks
export const shipmentCallbacks = {
  assignSuccess: () => showSuccess("Phân công thành công", "Tài xế đã được phân công cho vận đơn."),
  assignError: () => showError("Phân công thất bại", "Không thể phân công tài xế. Vui lòng thử lại."),
  unassignSuccess: () => showSuccess("Đã huỷ phân công", "Tài xế đã được gỡ khỏi vận đơn."),
  unassignError: () => showError("Huỷ phân công thất bại", "Không thể huỷ phân công. Vui lòng thử lại."),
  reassignSuccess: () => showSuccess("Chuyển giao thành công", "Vận đơn đã được chuyển sang tài xế mới."),
  reassignError: () => showError("Chuyển giao thất bại", "Không thể chuyển giao. Vui lòng thử lại."),
  dispatchSuccess: () => showSuccess("Điều phối thành công", "Tài xế phù hợp đã được gán cho vận đơn."),
  dispatchError: () => showError("Điều phối thất bại", "Không tìm được tài xế phù hợp. Vui lòng thử lại."),
  cancelSuccess: () => showSuccess("Đã huỷ vận đơn", "Vận đơn đã được huỷ thành công."),
  cancelError: () => showError("Huỷ vận đơn thất bại", "Không thể huỷ vận đơn. Vui lòng thử lại."),
};
