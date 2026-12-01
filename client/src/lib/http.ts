import type { ApiErrorBody } from '@/types/api';
import { useAuthStore } from '@/stores/auth';
import { currentLanguage, t } from '@/i18n';

export const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public code: string,
    public details?: { path: string; message: string }[],
  ) {
    super(message);
  }
  /** Field → message map, handy for surfacing server validation in forms. */
  get fieldErrors(): Record<string, string> {
    return Object.fromEntries((this.details ?? []).map((d) => [d.path, d.message]));
  }
}

/** Translates known API error codes; English server text is used as-is otherwise. */
function localizedMessage(err: ApiErrorBody['error'] | undefined, status: number) {
  const fallback = err?.message ?? `Request failed (${status})`;
  if (currentLanguage() === 'en' || !err) return fallback;
  let code = err.code;
  if (code === 'CONFLICT') code = /email/i.test(err.message) ? 'EMAIL_TAKEN' : /username/i.test(err.message) ? 'USERNAME_TAKEN' : code;
  return t(`errors.${code}`, { defaultValue: fallback });
}

type Query = Record<string, string | number | boolean | undefined | null>;

function buildUrl(path: string, query?: Query) {
  const url = `${API_BASE}${path}`;
  if (!query) return url;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null && v !== '') params.set(k, String(v));
  }
  const qs = params.toString();
  return qs ? `${url}?${qs}` : url;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  query?: Query;
  body?: unknown;
  signal?: AbortSignal;
}

export async function request<T>(path: string, { method = 'GET', query, body, signal }: RequestOptions = {}): Promise<T> {
  // The API serves curated content in the UI language (falls back to English).
  const headers: Record<string, string> = { Accept: 'application/json', 'Accept-Language': currentLanguage() };
  const token = useAuthStore.getState().token;
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload: BodyInit | undefined;
  if (body instanceof FormData) payload = body; // browser sets multipart boundary
  else if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  let res: Response;
  try {
    res = await fetch(buildUrl(path, query), { method, headers, body: payload, signal });
  } catch (err) {
    if ((err as Error).name === 'AbortError') throw err;
    throw new ApiError(0, t('errors.network'), 'NETWORK_ERROR');
  }

  if (res.status === 204) return undefined as T;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = (data as ApiErrorBody | null)?.error;
    if (res.status === 401 && token) useAuthStore.getState().logout(); // expired session
    throw new ApiError(res.status, localizedMessage(err, res.status), err?.code ?? 'ERROR', err?.details);
  }
  return data as T;
}

export const http = {
  get: <T>(path: string, query?: Query, signal?: AbortSignal) => request<T>(path, { query, signal }),
  post: <T>(path: string, body?: unknown) => request<T>(path, { method: 'POST', body }),
  put: <T>(path: string, body?: unknown) => request<T>(path, { method: 'PUT', body }),
  patch: <T>(path: string, body?: unknown) => request<T>(path, { method: 'PATCH', body }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};
