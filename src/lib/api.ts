const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

export type ApiError = { message: string; code?: string };

async function getAuthHeaders(): Promise<HeadersInit> {
  const token = localStorage.getItem('access_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const err: ApiError = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message ?? res.statusText);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  async get<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: { ...(await getAuthHeaders()), ...options?.headers },
    });
    return handleResponse<T>(res);
  },

  async post<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      ...options,
      headers: { ...(await getAuthHeaders()), ...options?.headers },
    });
    return handleResponse<T>(res);
  },

  async put<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'PUT',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      ...options,
      headers: { ...(await getAuthHeaders()), ...options?.headers },
    });
    return handleResponse<T>(res);
  },

  async patch<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'PATCH',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      ...options,
      headers: { ...(await getAuthHeaders()), ...options?.headers },
    });
    return handleResponse<T>(res);
  },

  async delete<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'DELETE',
      ...options,
      headers: { ...(await getAuthHeaders()), ...options?.headers },
    });
    return handleResponse<T>(res);
  },
};
