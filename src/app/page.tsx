export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
     

      {/* Main */}
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-6">
          Dashboard
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Orders */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold mb-2">
              Quản lý đơn hàng
            </h2>
            <p className="text-gray-500 mb-4">
              Xem và quản lý tất cả đơn hàng
            </p>
            <a
              href="/orders"
              className="text-blue-600 font-medium hover:underline"
            >
              Xem chi tiết →
            </a>
          </div>

          {/* Create */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold mb-2">
              Tạo đơn mới
            </h2>
            <p className="text-gray-500 mb-4">
              Tạo vận đơn mới cho khách hàng
            </p>
            <a
              href="/orders/create"
              className="text-blue-600 font-medium hover:underline"
            >
              Tạo ngay →
            </a>
          </div>

          {/* Users */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-lg font-semibold mb-2">
              Quản lý người dùng
            </h2>
            <p className="text-gray-500 mb-4">
              Quản lý nhân viên và khách hàng
            </p>
            <a
              href="/users"
              className="text-blue-600 font-medium hover:underline"
            >
              Xem danh sách →
            </a>
          </div>

        </div>
      </main>
    </div>
  );
}
// Trang chủ dashboard, có thể thêm các card để dẫn đến các trang quản lý khác nhau như đơn hàng, khách hàng, báo cáo...