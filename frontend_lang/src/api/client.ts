import { handleMockRequest } from '../mocks/mockRouter';

export class ApiError extends Error {
  status: number;
  error?: string;

  constructor(message: string, status: number, error?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.error = error;
  }
}

interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

export async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { params, headers, ...customConfig } = options;

  let url = endpoint;
  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += (url.includes('?') ? '&' : '?') + queryString;
    }
  }

  const token = localStorage.getItem('token');

  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...customConfig,
    headers: {
      ...defaultHeaders,
      ...headers,
    },
  };

  if (import.meta.env.VITE_USE_MOCK === 'true') {
    return handleMockRequest<T>(endpoint, {
      method: customConfig.method,
      params,
      body: customConfig.body,
    });
  }

  let response: Response;
  try {
    response = await fetch(url, config);
  } catch {
    return handleMockRequest<T>(endpoint, {
      method: customConfig.method,
      params,
      body: customConfig.body,
    });
  }

  const contentType = response.headers.get('content-type') || '';
  if (
    response.status === 404 ||
    response.status === 405 ||
    response.status === 501 ||
    response.status === 502 ||
    response.status === 503 ||
    (!contentType.includes('application/json') && response.status !== 204)
  ) {
    return handleMockRequest<T>(endpoint, {
      method: customConfig.method,
      params,
      body: customConfig.body,
    });
  }

  if (!response.ok) {
    let errorData: { message?: string; error?: string };
    try {
      errorData = (await response.json()) as { message?: string; error?: string };
    } catch {
      errorData = { message: response.statusText || 'An error occurred' };
    }

    const message = errorData.message || 'Request failed';

    if (response.status === 401) {
      window.dispatchEvent(new CustomEvent('auth:unauthorized'));
    } else if (response.status === 403 && (errorData.error === 'Subscription Required' || message.includes('Subscription'))) {
      window.dispatchEvent(new CustomEvent('auth:subscription-required', { detail: { message } }));
    }

    throw new ApiError(message, response.status, errorData.error);
  }

  // Handle 204 No Content or empty bodies
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}
