const BASE_URL =  "http://localhost:5001/api";

const REQUEST_TIMEOUT_MS = 15_000;

type ApiError = {
  message?: string;
  error?: string;
  statusCode?: number;
};

export class HttpError extends Error {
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

let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
  const refreshToken = localStorage.getItem("refreshToken");

  if (!refreshToken) {
    throw new HttpError("No refresh token available", 401);
  }

  const res = await fetch(`${BASE_URL}/v1/auth/refresh-token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) {
    throw new HttpError("Refresh token expired", 401);
  }

  const data = await res.json();

  const newAccessToken: string = data.data.accessToken;
  const newRefreshToken: string = data.data.refreshToken;

  localStorage.setItem("accessToken", newAccessToken);
  localStorage.setItem("refreshToken", newRefreshToken);

  
  window.dispatchEvent(
    new CustomEvent("tokenRefreshed", { detail: { accessToken: newAccessToken } })
  );

  return newAccessToken;
}

async function api<T>(
  url: string,
  options: RequestInit = {},

  skipRefresh = false
): Promise<T> {
  const token = localStorage.getItem("accessToken");
  const isFormData = options.body instanceof FormData;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let res: Response;

  try {
    res = await fetch(`${BASE_URL}${url}`, {
      ...options,
      signal: controller.signal,
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers ?? {}),
      },
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new HttpError("Request timeout, vui lòng thử lại", 408);
    }
    throw new HttpError("Không thể kết nối đến server", 0);
  } finally {
    clearTimeout(timeoutId);
  }

  const data: unknown = await parseResponse(res);

  if (!res.ok) {
    const err = data as ApiError | string | null;

    const message =
      typeof err === "object" &&
      err !== null &&
      ("message" in err || "error" in err)
        ? err.message ?? err.error ?? `HTTP ${res.status}`
        : `HTTP ${res.status}`;

    if (res.status === 401) {
      if (skipRefresh || !localStorage.getItem("refreshToken")) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        throw new HttpError("Session expired, vui lòng đăng nhập lại", 401, data);
      }

      try {
        
        if (!refreshPromise) {
          refreshPromise = refreshAccessToken().finally(() => {
          
            refreshPromise = null;
          });
        }

        await refreshPromise;

        return api<T>(url, options, true);
      } catch {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        throw new HttpError("Session expired, vui lòng đăng nhập lại", 401, data);
      }
    }

    if (res.status === 403) {
      throw new HttpError("Bạn không có quyền truy cập tài nguyên này", 403, data);
    }

    if (res.status === 400) {
      throw new HttpError(message, 400, data);
    }

    if (res.status === 404) {
      throw new HttpError("Không tìm thấy tài nguyên", 404, data);
    }

    if (res.status >= 500) {
      throw new HttpError("Lỗi hệ thống, vui lòng thử lại sau", res.status, data);
    }

    throw new HttpError(message, res.status, data);
  }

  return data as T;
}

export default api;