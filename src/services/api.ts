export const API_BASE_URL = 'http://192.168.1.98:4000';

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  token?: string;
  body?: unknown;
};

const API_TIMEOUT_MS = 12000;

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', token, body } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Tiempo de espera agotado. Verifica conexión con el backend.');
    }
    throw new Error('No se pudo conectar con el servidor. Revisa API_BASE_URL y backend.');
  } finally {
    clearTimeout(timeoutId);
  }

  const contentType = response.headers.get('content-type');
  const isJson = contentType?.includes('application/json');

  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const message =
      (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string'
        ? data.message
        : null) || `HTTP ${response.status}`;
    throw new Error(message);
  }

  return data as T;
}

export type AuthResponse = {
  message?: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    role: 'CLIENTE' | 'REPARTIDOR' | 'ADMIN';
    phone?: string | null;
    isActive?: boolean;
    createdAt?: string;
  };
  accessToken: string;
  refreshToken: string;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
  role?: 'CLIENTE' | 'REPARTIDOR' | 'ADMIN';
};

export type LoginPayload = {
  email: string;
  password: string;
};

export function registerRequest(payload: RegisterPayload) {
  return apiRequest<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: payload,
  });
}

export function loginRequest(payload: LoginPayload) {
  return apiRequest<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: payload,
  });
}
