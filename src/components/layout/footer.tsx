import Image from "next/image";
import {
  
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="bg-[#e5e7eb] text-sm text-gray-800 pt-10 border-t">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* LEFT */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Image src="/logo.png" alt="logo" width={120} height={40} />
          </div>

          <h2 className="font-semibold text-base uppercase mb-2">
            Công ty TNHH Một Thành Viên Chuyển Phát Nhanh Thuận Phong
          </h2>

          <p className="text-gray-600">
            Giấy CNĐKKD: 0313617136 - Ngày cấp: 13/01/2016, đăng ký thay đổi lần 13 ngày 18/08/2025
          </p>

          <p className="text-gray-600 mt-2">
            Cơ quan cấp: Phòng Đăng ký kinh doanh - Sở KH & ĐT TP.HCM
          </p>

          <div className="mt-4">
            <Image src="/logo.png" alt="bct" width={120} height={50} />
          </div>
        </div>

        {/* MIDDLE */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-3">Truy cập nhanh</h3>
            <ul className="space-y-2 text-gray-600">
              <li>Trung tâm chăm sóc khách hàng</li>
              <li>Liên hệ với chúng tôi</li>
              <li>Chính sách khiếu nại</li>
              <li>Điều khoản chung</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Thông tin công ty</h3>
            <ul className="space-y-2 text-gray-600">
              <li>Câu chuyện thương hiệu</li>
              <li>Tầm nhìn & giá trị cốt lõi</li>
              <li>Lịch sử phát triển</li>
              <li>Mạng lưới & quy mô</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <h3 className="font-semibold mb-3">Thông tin liên hệ</h3>

          <div className="space-y-3 text-gray-600">
            <div className="flex items-center gap-2">
              <Mail size={16} /> cskh@jtexpress.vn
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} /> 1900 1088
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={16} />
              10 Mai Chí Thọ, Phường An Khánh, TP. Hồ Chí Minh
            </div>
          </div>

          <h3 className="font-semibold mt-6 mb-3">Tải ứng dụng</h3>

          
        </div>
      </div>

      {/* SOCIAL */}
      <div className="mt-10 border-t py-4 flex justify-center gap-4">
        <FaFacebook className="cursor-pointer hover:text-blue-600" />
        <FaInstagram className="cursor-pointer hover:text-pink-500" />
        <FaYoutube className="cursor-pointer hover:text-red-500" />
      </div>
    </footer>
  );
}