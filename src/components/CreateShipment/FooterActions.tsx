type Props = {
  onReset?: () => void;
  onSaveDraft?: () => void;
  onSubmit?: () => void;
  loading?: boolean;
};

export default function FooterActions({
  onReset,
  onSaveDraft,
  onSubmit,
  loading,
}: Props) {
  return (
    <div className="flex justify-end gap-3 bg-white p-4 rounded-xl shadow-sm">
      <button
        onClick={onReset}
        className="px-4 py-2 bg-gray-200 rounded-lg"
      >
        Làm mới
      </button>

      <button
        onClick={onSaveDraft}
        className="px-4 py-2 bg-yellow-400 rounded-lg"
      >
        Lưu nháp
      </button>

      <button
        onClick={onSubmit}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
      >
        {loading ? "Đang tạo..." : "Đăng đơn"}
      </button>
    </div>
  );
}