import { API_URL, BEARER_TOKEN_KEY, tokenStorage } from '@/lib/auth';
import { ensureDeviceSession } from '@/lib/device-session';

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
  ) {
    super(`API error ${status}: ${code}`);
  }
}

async function send(endpoint: string, body: FormData): Promise<Response> {
  const token = tokenStorage.getItem(BEARER_TOKEN_KEY);
  return fetch(`${API_URL}${endpoint}`, {
    method: 'POST',
    body,
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
}

/** POSTs a form to the api-service with this phone's token; retries once on 401/503. */
export async function apiPostForm<T>(endpoint: string, makeBody: () => FormData): Promise<T> {
  await ensureDeviceSession();
  let res = await send(endpoint, makeBody());
  if (res.status === 401 || res.status === 503) {
    await ensureDeviceSession();
    res = await send(endpoint, makeBody());
  }
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new ApiError(res.status, data.error ?? 'unavailable');
  }
  return (await res.json()) as T;
}
