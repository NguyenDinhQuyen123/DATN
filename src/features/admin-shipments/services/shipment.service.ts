import {
  ApiResponse,
  CreateShipmentDto,
  GetShipmentsParams,
  Shipment,
  ShipmentStatus,
  UpdateShipmentDto,
} from "../types/shipment.type";

const SHIPPERS = [
  { id: "SH-01", name: "Trần Văn Hùng",   phone: "0901111111", rating: 4.8, deliveries: 1240 },
  { id: "SH-02", name: "Lê Minh Khoa",    phone: "0902222222", rating: 4.5, deliveries: 876  },
  { id: "SH-03", name: "Nguyễn Thành Đạt",phone: "0903333333", rating: 4.9, deliveries: 2103 },
  { id: "SH-04", name: "Phạm Quốc Bảo",   phone: "0904444444", rating: 4.2, deliveries: 543  },
];

let MOCK: Shipment[] = [
  {
    id: "S-001", trackingCode: "VN20240101001",
    customer: "Nguyễn Văn An", customerId: "U-001",
    sender: "Shop Điện Tử ABC", senderPhone: "0281234567", senderAddr: "123 Lê Lợi, Q1, TP.HCM",
    receiver: "Trần Thị Bình",  receiverPhone: "0912345678", receiverAddr: "45 Hoàng Mai, Hà Nội",
    shipper: SHIPPERS[0], region: "Nội thành", type: "ELECTRONICS", status: "DELIVERED",
    priority: "EXPRESS", weight: 1.5, fee: 85000, codAmount: 1200000,
    notes: "Hàng dễ vỡ, nhẹ tay", postOfficeName: "Bưu cục Quận 1",
    estimatedAt: "2024-01-03T00:00:00Z", deliveredAt: "2024-01-03T14:30:00Z",
    createdAt: "2024-01-01T08:00:00Z", updatedAt: "2024-01-03T14:30:00Z",
    timeline: [
      { status: "PENDING",    note: "Đơn hàng được tạo",       location: "TP.HCM",  createdAt: "2024-01-01T08:00:00Z" },
      { status: "PICKED_UP",  note: "Shipper đã lấy hàng",      location: "Q1, HCM", createdAt: "2024-01-01T10:00:00Z" },
      { status: "IN_TRANSIT", note: "Đang vận chuyển liên tỉnh",location: "Đà Nẵng", createdAt: "2024-01-02T06:00:00Z" },
      { status: "DELIVERING", note: "Đang giao đến khách",      location: "Hà Nội",  createdAt: "2024-01-03T13:00:00Z" },
      { status: "DELIVERED",  note: "Giao thành công",          location: "Hà Nội",  createdAt: "2024-01-03T14:30:00Z" },
    ],
  },
  {
    id: "S-002", trackingCode: "VN20240215002",
    customer: "Lê Văn Cường", customerId: "U-003",
    sender: "Thời Trang XYZ", senderPhone: "0291234567", senderAddr: "88 Nguyễn Thị Thập, Q7, TP.HCM",
    receiver: "Phạm Thị Dung", receiverPhone: "0934567890", receiverAddr: "12 Trần Phú, Đà Nẵng",
    shipper: SHIPPERS[1], region: "Liên tỉnh", type: "PARCEL", status: "IN_TRANSIT",
    priority: "STANDARD", weight: 3.2, fee: 65000,
    postOfficeName: "Bưu cục Quận 7",
    estimatedAt: "2024-02-18T00:00:00Z",
    createdAt: "2024-02-15T09:00:00Z", updatedAt: "2024-02-16T06:00:00Z",
    timeline: [
      { status: "PENDING",    note: "Đơn hàng được tạo", location: "TP.HCM", createdAt: "2024-02-15T09:00:00Z" },
      { status: "PICKED_UP",  note: "Shipper đã lấy hàng",location: "Q7, HCM",createdAt: "2024-02-15T11:00:00Z" },
      { status: "IN_TRANSIT", note: "Đang vận chuyển",   location: "Đà Nẵng", createdAt: "2024-02-16T06:00:00Z" },
    ],
  },
  {
    id: "S-003", trackingCode: "VN20240320003",
    customer: "Hoàng Minh Đức", customerId: "U-005",
    sender: "Sách Tri Thức",  senderPhone: "0241234567", senderAddr: "67 Láng Hạ, Đống Đa, Hà Nội",
    receiver: "Vũ Thị Lan",   receiverPhone: "0945678901", receiverAddr: "22 Ngô Quyền, Sơn Trà, Đà Nẵng",
    shipper: SHIPPERS[2], region: "Liên tỉnh", type: "DOCUMENT", status: "PENDING",
    priority: "URGENT", weight: 0.5, fee: 120000,
    notes: "Tài liệu quan trọng",
    estimatedAt: "2024-03-22T00:00:00Z",
    createdAt: "2024-03-20T14:00:00Z", updatedAt: "2024-03-20T14:00:00Z",
    timeline: [
      { status: "PENDING", note: "Đơn hàng được tạo", location: "Hà Nội", createdAt: "2024-03-20T14:00:00Z" },
    ],
  },
  {
    id: "S-004", trackingCode: "VN20240410004",
    customer: "Đặng Quốc Huy", customerId: "U-007",
    sender: "Mỹ Phẩm Hana",  senderPhone: "0236234567", senderAddr: "34 Trần Phú, Hải Châu, Đà Nẵng",
    receiver: "Bùi Thị Mai",  receiverPhone: "0978901234", receiverAddr: "99 Nguyễn Trãi, Ninh Kiều, Cần Thơ",
    shipper: SHIPPERS[3], region: "Liên tỉnh", type: "FRAGILE", status: "FAILED",
    priority: "EXPRESS", weight: 0.8, fee: 95000, codAmount: 350000,
    notes: "Hàng dễ vỡ",
    createdAt: "2024-04-10T07:00:00Z", updatedAt: "2024-04-11T16:00:00Z",
    timeline: [
      { status: "PENDING",    note: "Đơn hàng được tạo",   location: "Đà Nẵng", createdAt: "2024-04-10T07:00:00Z" },
      { status: "PICKED_UP",  note: "Shipper đã lấy hàng", location: "Đà Nẵng", createdAt: "2024-04-10T09:00:00Z" },
      { status: "DELIVERING", note: "Đang giao đến khách", location: "Cần Thơ", createdAt: "2024-04-11T14:00:00Z" },
      { status: "FAILED",     note: "Không liên lạc được khách hàng", location: "Cần Thơ", createdAt: "2024-04-11T16:00:00Z" },
    ],
  },
  {
    id: "S-005", trackingCode: "VN20240501005",
    customer: "Ngô Thị Oanh", customerId: "U-010",
    sender: "Thực Phẩm Sạch",senderPhone: "0292234567", senderAddr: "88 Lý Tự Trọng, Q1, TP.HCM",
    receiver: "Trịnh Văn Nam",receiverPhone: "0989012345", receiverAddr: "12 Hoàng Diệu, Hải Châu, Đà Nẵng",
    shipper: SHIPPERS[0], region: "Liên tỉnh", type: "FOOD", status: "DELIVERING",
    priority: "URGENT", weight: 5.0, fee: 150000,
    notes: "Thực phẩm tươi, giao nhanh",
    estimatedAt: "2024-05-02T00:00:00Z",
    createdAt: "2024-05-01T06:00:00Z", updatedAt: "2024-05-01T18:00:00Z",
    timeline: [
      { status: "PENDING",    note: "Đơn hàng được tạo",  location: "TP.HCM",  createdAt: "2024-05-01T06:00:00Z" },
      { status: "PICKED_UP",  note: "Shipper đã lấy hàng",location: "Q1, HCM", createdAt: "2024-05-01T08:00:00Z" },
      { status: "IN_TRANSIT", note: "Đang vận chuyển",    location: "Đà Nẵng", createdAt: "2024-05-01T14:00:00Z" },
      { status: "DELIVERING", note: "Đang giao đến khách",location: "Đà Nẵng", createdAt: "2024-05-01T18:00:00Z" },
    ],
  },
  {
    id: "S-006", trackingCode: "VN20240505006",
    customer: "Phan Thị Phương", customerId: "U-011",
    sender: "Điện Máy Xanh",  senderPhone: "0281111111", senderAddr: "200 Quang Trung, Gò Vấp, TP.HCM",
    receiver: "Lý Văn Quân",   receiverPhone: "0912233445", receiverAddr: "34 Hoàn Kiếm, Hà Nội",
    shipper: null, region: "Liên tỉnh", type: "BULKY", status: "PENDING",
    priority: "STANDARD", weight: 25.0, fee: 350000,
    notes: "Tủ lạnh, cần xe tải",
    estimatedAt: "2024-05-08T00:00:00Z",
    createdAt: "2024-05-05T10:00:00Z", updatedAt: "2024-05-05T10:00:00Z",
    timeline: [
      { status: "PENDING", note: "Đơn hàng được tạo, chờ phân shipper", location: "TP.HCM", createdAt: "2024-05-05T10:00:00Z" },
    ],
  },
  {
    id: "S-007", trackingCode: "VN20240510007",
    customer: "Trần Thị Bình", customerId: "U-002",
    sender: "Shop Giày XYZ",   senderPhone: "0282222222", senderAddr: "45 Nguyễn Huệ, Q1, TP.HCM",
    receiver: "Nguyễn Văn An", receiverPhone: "0901234567", receiverAddr: "78 Đinh Tiên Hoàng, Q1, TP.HCM",
    shipper: SHIPPERS[1], region: "Nội thành", type: "PARCEL", status: "RETURNED",
    priority: "STANDARD", weight: 1.2, fee: 30000,
    notes: "Khách từ chối nhận hàng",
    createdAt: "2024-05-10T08:00:00Z", updatedAt: "2024-05-11T10:00:00Z",
    timeline: [
      { status: "PENDING",    note: "Đơn hàng được tạo",      location: "TP.HCM", createdAt: "2024-05-10T08:00:00Z" },
      { status: "PICKED_UP",  note: "Shipper đã lấy hàng",    location: "Q1, HCM",createdAt: "2024-05-10T10:00:00Z" },
      { status: "DELIVERING", note: "Đang giao",               location: "Q1, HCM",createdAt: "2024-05-10T14:00:00Z" },
      { status: "FAILED",     note: "Khách từ chối nhận hàng",location: "Q1, HCM",createdAt: "2024-05-10T15:00:00Z" },
      { status: "RETURNED",   note: "Đang hoàn hàng về kho",  location: "Q1, HCM",createdAt: "2024-05-11T10:00:00Z" },
    ],
  },
  {
    id: "S-008", trackingCode: "VN20240512008",
    customer: "Hoàng Minh Đức", customerId: "U-005",
    sender: "Văn Phòng Phẩm ABC",senderPhone: "0243333333", senderAddr: "100 Kim Mã, Ba Đình, Hà Nội",
    receiver: "Vũ Thị Lan",      receiverPhone: "0945678901", receiverAddr: "56 Lê Duẩn, Hải Châu, Đà Nẵng",
    shipper: SHIPPERS[2], region: "Liên tỉnh", type: "DOCUMENT", status: "AT_POST",
    priority: "EXPRESS", weight: 0.3, fee: 75000,
    postOfficeName: "Bưu cục Hoàn Kiếm",
    estimatedAt: "2024-05-14T00:00:00Z",
    createdAt: "2024-05-12T09:00:00Z", updatedAt: "2024-05-12T20:00:00Z",
    timeline: [
      { status: "PENDING",    note: "Đơn hàng được tạo",   location: "Hà Nội",    createdAt: "2024-05-12T09:00:00Z" },
      { status: "PICKED_UP",  note: "Shipper đã lấy hàng", location: "Ba Đình, HN",createdAt: "2024-05-12T11:00:00Z" },
      { status: "AT_POST",    note: "Đang tại bưu cục trung chuyển", location: "Bưu cục Hoàn Kiếm", createdAt: "2024-05-12T20:00:00Z" },
    ],
  },
];

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));
const genId = () => "S-" + Date.now().toString().slice(-6);
const genCode = () => "VN" + Date.now().toString();

export const shipmentService = {
  async getAll(params: GetShipmentsParams): Promise<ApiResponse<Shipment[]>> {
    await delay();
    let list = [...MOCK];

    if (params.search) {
      const kw = params.search.toLowerCase();
      list = list.filter(
        (s) =>
          s.trackingCode.toLowerCase().includes(kw) ||
          s.customer.toLowerCase().includes(kw) ||
          s.sender.toLowerCase().includes(kw) ||
          s.receiver.toLowerCase().includes(kw) ||
          s.receiverAddr.toLowerCase().includes(kw)
      );
    }
    if (params.status)   list = list.filter((s) => s.status   === params.status);
    if (params.priority) list = list.filter((s) => s.priority === params.priority);
    if (params.type)     list = list.filter((s) => s.type     === params.type);
    if (params.region)   list = list.filter((s) => s.region   === params.region);

    const page      = params.page     ?? 1;
    const pageSize  = params.pageSize ?? 10;
    const totalCount = list.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    const sliced    = list.slice((page - 1) * pageSize, page * pageSize);

    return {
      data: sliced,
      pagination: { currentPage: page, totalPages, totalCount, hasNext: page < totalPages, hasPrevious: page > 1 },
    };
  },

  async getById(id: string): Promise<ApiResponse<Shipment>> {
    await delay();
    const item = MOCK.find((s) => s.id === id);
    if (!item) throw new Error("Not found");
    return { data: item };
  },

  async create(dto: CreateShipmentDto): Promise<ApiResponse<Shipment>> {
    await delay();
    const shipper = SHIPPERS.find((sh) => sh.id === dto.shipperId) ?? null;
    const newItem: Shipment = {
      id: genId(),
      trackingCode: genCode(),
      ...dto,
      customerId: dto.customerId ?? "",
      receiver: dto.receiver,
      receiverPhone: dto.receiverPhone,
      shipper,
      status: "PENDING",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      timeline: [{ status: "PENDING", note: "Đơn hàng được tạo", location: "Hệ thống", createdAt: new Date().toISOString() }],
    };
    MOCK.unshift(newItem);
    return { data: newItem };
  },

  async update(id: string, dto: UpdateShipmentDto): Promise<ApiResponse<Shipment>> {
    await delay();
    const idx = MOCK.findIndex((s) => s.id === id);
    if (idx === -1) throw new Error("Not found");
    MOCK[idx] = { ...MOCK[idx], ...dto, updatedAt: new Date().toISOString() };

    // Auto add timeline entry on status change
    if (dto.status) {
      MOCK[idx].timeline.push({
        status: dto.status as ShipmentStatus,
        note: `Trạng thái cập nhật: ${dto.status}`,
        location: "Hệ thống",
        createdAt: new Date().toISOString(),
      });
    }
    return { data: MOCK[idx] };
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    await delay();
    MOCK = MOCK.filter((s) => s.id !== id);
    return { data: undefined };
  },
};