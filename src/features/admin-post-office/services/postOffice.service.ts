import {
  ApiResponse,
  CreatePostOfficeRequest,
  GetPostOfficesParams,
  PostOffice,
  PostOfficeStatus,
  UpdatePostOfficeRequest,
} from "../types/postOffice.type";

let MOCK_DATA: PostOffice[] = [
  { id: "PO-001", code: "HCM001", name: "Bưu cục Quận 1", address: "123 Lê Lợi", province: "TP.HCM", district: "Quận 1", phone: "0281234567", email: "q1@postoffice.vn", managerName: "Nguyễn Văn A", status: "ACTIVE", totalShipments: 1240, createdAt: "2023-01-10T00:00:00Z" },
  { id: "PO-002", code: "HCM002", name: "Bưu cục Quận 3", address: "45 Võ Văn Tần", province: "TP.HCM", district: "Quận 3", phone: "0281234568", email: "q3@postoffice.vn", managerName: "Trần Thị B", status: "ACTIVE", totalShipments: 980, createdAt: "2023-02-15T00:00:00Z" },
  { id: "PO-003", code: "HCM003", name: "Bưu cục Quận 7", address: "88 Nguyễn Thị Thập", province: "TP.HCM", district: "Quận 7", phone: "0281234569", email: "q7@postoffice.vn", managerName: "Lê Văn C", status: "ACTIVE", totalShipments: 1560, createdAt: "2023-03-20T00:00:00Z" },
  { id: "PO-004", code: "HNI001", name: "Bưu cục Hoàn Kiếm", address: "12 Hàng Bài", province: "Hà Nội", district: "Hoàn Kiếm", phone: "0241234567", email: "hk@postoffice.vn", managerName: "Phạm Thị D", status: "ACTIVE", totalShipments: 2100, createdAt: "2023-01-05T00:00:00Z" },
  { id: "PO-005", code: "HNI002", name: "Bưu cục Đống Đa", address: "67 Láng Hạ", province: "Hà Nội", district: "Đống Đa", phone: "0241234568", email: "dd@postoffice.vn", managerName: "Hoàng Văn E", status: "INACTIVE", totalShipments: 430, createdAt: "2023-04-10T00:00:00Z" },
  { id: "PO-006", code: "DNG001", name: "Bưu cục Hải Châu", address: "34 Trần Phú", province: "Đà Nẵng", district: "Hải Châu", phone: "0236234567", email: "hc@postoffice.vn", managerName: "Vũ Thị F", status: "ACTIVE", totalShipments: 870, createdAt: "2023-05-01T00:00:00Z" },
  { id: "PO-007", code: "DNG002", name: "Bưu cục Sơn Trà", address: "22 Ngô Quyền", province: "Đà Nẵng", district: "Sơn Trà", phone: "0236234568", email: "st@postoffice.vn", managerName: "Đặng Văn G", status: "MAINTENANCE", totalShipments: 320, createdAt: "2023-06-15T00:00:00Z" },
  { id: "PO-008", code: "CTH001", name: "Bưu cục Ninh Kiều", address: "99 Nguyễn Trãi", province: "Cần Thơ", district: "Ninh Kiều", phone: "0292234567", email: "nk@postoffice.vn", managerName: "Bùi Thị H", status: "ACTIVE", totalShipments: 650, createdAt: "2023-07-20T00:00:00Z" },
];

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));
const genId = () => "PO-" + Date.now().toString().slice(-6);

export const postOfficeService = {
  async getAll(params: GetPostOfficesParams): Promise<ApiResponse<PostOffice[]>> {
    await delay();
    let list = [...MOCK_DATA];

    if (params.search) {
      const kw = params.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(kw) ||
          p.code.toLowerCase().includes(kw) ||
          p.address.toLowerCase().includes(kw) ||
          p.managerName.toLowerCase().includes(kw)
      );
    }
    if (params.status) list = list.filter((p) => p.status === params.status);
    if (params.province) list = list.filter((p) => p.province === params.province);

    const page = params.page ?? 1;
    const pageSize = params.pageSize ?? 10;
    const totalCount = list.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    const sliced = list.slice((page - 1) * pageSize, page * pageSize);

    return {
      data: sliced,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    };
  },

  async getById(id: string): Promise<ApiResponse<PostOffice>> {
    await delay();
    const item = MOCK_DATA.find((p) => p.id === id);
    if (!item) throw new Error("Not found");
    return { data: item };
  },

  async create(data: CreatePostOfficeRequest): Promise<ApiResponse<PostOffice>> {
    await delay();
    const newItem: PostOffice = {
      id: genId(),
      ...data,
      status: "ACTIVE",
      totalShipments: 0,
      createdAt: new Date().toISOString(),
    };
    MOCK_DATA.unshift(newItem);
    return { data: newItem };
  },

  async update(id: string, data: UpdatePostOfficeRequest): Promise<ApiResponse<PostOffice>> {
    await delay();
    const idx = MOCK_DATA.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Not found");
    MOCK_DATA[idx] = { ...MOCK_DATA[idx], ...data };
    return { data: MOCK_DATA[idx] };
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    await delay();
    MOCK_DATA = MOCK_DATA.filter((p) => p.id !== id);
    return { data: undefined };
  },
};