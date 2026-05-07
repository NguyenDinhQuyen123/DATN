const BASE_URL = "http://localhost:5001/api";

type ApiError = {
  message?: string;
  error?: string;
  statusCode?: number;
};

class HttpError extends Error {
  status: number;
  data?: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.data = data;
  }
}

function isJsonResponse(contentType: string | null): boolean {
  return !!contentType?.includes("application/json");
}

async function parseResponse(res: Response): Promise<unknown> {
  const contentType = res.headers.get("content-type");

  if (isJsonResponse(contentType)) {
    try {
      return await res.json();
    } catch {
      return null;
    }
  }

  try {
    return await res.text();
  } catch {
    return null;
  }
}

async function api<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("accessToken");
  const isFormData = options.body instanceof FormData;

  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${url}`, {
      ...options,
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new HttpError("Không thể kết nối đến server", 0);
  }

  

  const data: unknown = await parseResponse(res);

  if (!res.ok) {
    const err = data as ApiError | string | null;

    const message =
      typeof err === "object" &&
      err !== null &&
      ("message" in err || "error" in err)
        ? (err.message || err.error || `HTTP ${res.status}`)
        : `HTTP ${res.status}`;

    if (res.status === 401) {
      localStorage.removeItem("accessToken");
        throw new HttpError("Phiên đăng nhập hết hạn, vui lòng đăng nhập lại", 401, data);
    }

    if (res.status === 403) {
      throw new HttpError("Bạn không có quyền truy cập", 403, data);
    }

    if (res.status === 400) {
      throw new HttpError(message, 400, data);
    }

    if (res.status >= 500) {
      throw new HttpError("Lỗi hệ thống, vui lòng thử lại", res.status, data);
    }

    throw new HttpError(message, res.status, data);
  }

  return data as T;
}

export default api;