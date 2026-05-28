import AboutFeatureCard from "./AboutFeatureCard";

const features = [
  {
    icon: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png",
    title: "Tạo vận đơn",
    description:
      "Người dùng có thể tạo vận đơn nhanh chóng, nhập thông tin người gửi, người nhận, loại hàng hóa và phí vận chuyển chỉ trong vài bước.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    title: "Quản lý đơn",
    description:
      "Hệ thống hỗ trợ quản lý toàn bộ vận đơn do người dùng tạo ra, theo dõi trạng thái giao hàng và lịch sử vận chuyển theo thời gian thực.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/1046/1046857.png",
    title: "Theo dõi vận chuyển",
    description:
      "Người dùng dễ dàng tra cứu vị trí và trạng thái đơn hàng từ lúc tạo đơn cho đến khi giao thành công.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
    title: "Quản lý COD",
    description:
      "Theo dõi số tiền thu hộ COD, lịch sử thanh toán và thống kê doanh thu vận chuyển một cách trực quan.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/2921/2921222.png",
    title: "Kho vận",
    description:
      "Hệ thống hỗ trợ quản lý kho hàng, phân loại đơn và điều phối giao nhận hiệu quả giữa các khu vực.",
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3050/3050525.png",
    title: "Báo cáo thống kê",
    description:
      "Cung cấp dashboard thống kê số lượng đơn hàng, doanh thu, tỷ lệ giao thành công và hiệu suất vận hành.",
  },
];

export default function AboutFeatures() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {features.map((item) => (
        <AboutFeatureCard
          key={item.title}
          icon={item.icon}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
}