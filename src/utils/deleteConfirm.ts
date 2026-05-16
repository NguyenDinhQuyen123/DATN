import Swal from "sweetalert2";

export const confirmDelete = async (onConfirm: () => void) => {
  const result = await Swal.fire({
    title: "Xác nhận xóa",
    text: "Bạn có chắc muốn xóa không?",
    icon: "warning",
    width: 400,
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Xóa",
    cancelButtonText: "Hủy",
  });

  if (result.isConfirmed) {
    onConfirm();
  }
};

export const showDeleteSuccess = () => {
  Swal.fire({
    title: "Đã xóa!",
    text: "Xóa thành công.",
    icon: "success",
   
    timer: 1500,
    showConfirmButton: false,
  });
};

export const showDeleteError = () => {
  Swal.fire({
    title: "Lỗi!",
    text: "Xóa thất bại, vui lòng thử lại.",
    icon: "error",

    confirmButtonColor: "#ef4444",
  });
};