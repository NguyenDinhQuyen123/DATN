import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-100 pt-10 text-sm text-gray-700">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-3">
        
        {/* LEFT */}
        <div>
          {/* LOGO */}
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-base font-bold text-white shadow-sm">
              W
            </div>

            <div>
              <h1 className="text-2xl font-roboto font-bold tracking-wide text-red-700">
                WMS
              </h1>

              <p className="text-xs text-gray-500">
                Wallet Management System
              </p>
            </div>
          </div>

          <h2 className="mb-3 text-base font-semibold uppercase leading-6">
            Đồ án tốt nghiệp - Hệ thống quản lý vận đơn 
          </h2>

          <p className="leading-6 text-gray-600">
            Website hỗ trợ quản lý sản phẩm, vận đơn,
            thanh toán COD và theo dõi dòng tiền vận
            chuyển được xây dựng bằng{" "}
            <span className="font-medium text-blue-600">
              Next.js
            </span>
            ,{" "}
            <span className="font-medium text-blue-600">
              TypeScript
            </span>{" "}
            và{" "}
            <span className="font-medium text-blue-600">
              NestJS
            </span>
            .
          </p>

          <p className="mt-3 text-gray-600">
            Hệ thống hỗ trợ thống kê doanh thu,
            đối soát COD và quản lý thanh toán
            đơn hàng theo thời gian thực.
          </p>
        </div>

        {/* MIDDLE */}
        <div className="grid grid-cols-2 gap-6">
          
          {/* DỊCH VỤ */}
          <div>
            <h3 className="mb-3 text-base font-semibold">
              Dịch vụ
            </h3>

            <ul className="space-y-2 text-gray-600">
              <li>Quản lý vận đơn thông minh</li>
              <li>Theo dõi trạng thái giao hàng</li>
              <li>Đối soát thanh toán COD</li>
              <li>Thống kê doanh thu vận chuyển</li>
              <li>Hỗ trợ quản lý dòng tiền</li>
            </ul>
          </div>

          {/* GIẢI PHÁP */}
          <div>
            <h3 className="mb-3 text-base font-semibold">
              Giải pháp
            </h3>

            <ul className="space-y-2 text-gray-600">
              <li>Tối ưu quy trình vận chuyển</li>
              <li>Quản lý dữ liệu thời gian thực</li>
              <li>Hệ thống dashboard trực quan</li>
              <li>Báo cáo & phân tích dữ liệu</li>
              <li>Nâng cao hiệu suất quản lý</li>
            </ul>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <h3 className="mb-3 text-base font-semibold">
            Thông tin liên hệ
          </h3>

          <div className="space-y-4 text-gray-600">
            <div className="flex items-center gap-3">
              <Mail
                size={18}
                className="text-blue-600"
              />

              <span>
                wms.support@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Phone
                size={18}
                className="text-blue-600"
              />

              <span>0123 456 789</span>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                className="mt-1 text-blue-600"
              />

              <span>
                Đại học Đông Á - Đà Nẵng
              </span>
            </div>
          </div>

          {/* SOCIAL */}
          <div className="mt-6 flex gap-4 text-xl">
            <FaFacebook className="cursor-pointer transition hover:text-blue-600" />

            <FaInstagram className="cursor-pointer transition hover:text-pink-500" />

            <FaYoutube className="cursor-pointer transition hover:text-red-500" />
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="mt-10 border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © 2026 WMS - Wallet Management System.
        All rights reserved.
      </div>
    </footer>
  );
}