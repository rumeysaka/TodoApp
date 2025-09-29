export type ApiResult<T> =
  | { ok: true; data: T; status: number }
  | { ok: false; error: string; status: number };

const API_BASE = "/api";

async function request<T>(path: string, init?: RequestInit): Promise<ApiResult<T>> {
  try {
    const res = await fetch(`${API_BASE}${path}`, init);
    const ct = res.headers.get("content-type") ?? "";
    const isJson = ct.includes("application/json");

    let body: any = null;
    if (isJson) body = await res.json().catch(() => null);
    else body = await res.text().catch(() => null);

    if (!res.ok) {
      const msg =
        (typeof body === "object" && body?.message) ||
        res.statusText ||
        "Request failed";
      return { ok: false, error: msg, status: res.status };
    }
    return { ok: true, data: body as T, status: res.status };
  } catch {
    return { ok: false, error: "Network error. Please try again.", status: 0 };
  }
}

export const http = {
  get: <T>(url: string) => request<T>(url),
  post: <T>(url: string, data?: unknown) =>
    request<T>(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: data != null ? JSON.stringify(data) : undefined,
    }),
  put: <T>(url: string, data?: unknown) =>
    request<T>(url, {
      method: "PUT",
      headers: data ? { "Content-Type": "application/json" } : undefined,
      body: data != null ? JSON.stringify(data) : undefined,
    }),
  del: <T>(url: string) => request<T>(url, { method: "DELETE" }),
};
