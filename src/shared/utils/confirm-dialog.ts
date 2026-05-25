// ============================================================================
// Confirm dialog utilities — wraps SweetAlert2 for common confirmation UX.
// ============================================================================

import Swal from 'sweetalert2';

/**
 * Show a delete confirmation dialog.
 * Executes `onConfirm` only if the user confirms.
 *
 * @example
 * ```ts
 * await confirmDelete(() => productService.delete(id));
 * ```
 */
export async function confirmDelete(onConfirm: () => void): Promise<void> {
  const result = await Swal.fire({
    title: 'Xác nhận xóa',
    text: 'Bạn có chắc muốn xóa không?',
    icon: 'warning',
    width: 400,
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Xóa',
    cancelButtonText: 'Hủy',
  });

  if (result.isConfirmed) {
    onConfirm();
  }
}

/** Show a success notification after deletion. */
export function showDeleteSuccess(): void {
  Swal.fire({
    title: 'Đã xóa!',
    text: 'Xóa thành công.',
    icon: 'success',
    timer: 1500,
    showConfirmButton: false,
  });
}

/** Show an error notification after a failed deletion. */
export function showDeleteError(): void {
  Swal.fire({
    title: 'Lỗi!',
    text: 'Xóa thất bại, vui lòng thử lại.',
    icon: 'error',
    confirmButtonColor: '#ef4444',
  });
}
