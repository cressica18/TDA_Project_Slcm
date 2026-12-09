export class ApiError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  signal?: AbortSignal;
}

const DEFAULT_API_BASE = import.meta.env.VITE_API_BASE_URL ?? '';

export function createApiClient(baseUrl: string = DEFAULT_API_BASE) {
  async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { body, headers, credentials = 'include', ...rest } = options;
    const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

    const response = await fetch(`${baseUrl}${path}`, {
      ...rest,
      // Required for HttpOnly cookie authentication across API requests.
      credentials,
      headers: {
        ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
        Accept: 'application/json',
        ...headers,
      },
      body:
        body === undefined
          ? undefined
          : isFormData
            ? (body as FormData)
            : JSON.stringify(body),
    });

    if (!response.ok) {
      let errorDetails: unknown;
      try {
        errorDetails = await response.json();
      } catch {
        errorDetails = await response.text().catch(() => undefined);
      }

      const detailMessage =
        typeof errorDetails === 'object' &&
        errorDetails !== null &&
        'message' in errorDetails &&
        typeof (errorDetails as { message: unknown }).message === 'string'
          ? (errorDetails as { message: string }).message
          : `Request failed with status ${response.status}`;

      throw new ApiError(detailMessage, response.status, errorDetails);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }

  return {
    get: <T>(path: string, options?: RequestOptions) =>
      request<T>(path, { ...options, method: 'GET' }),
    post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>(path, { ...options, method: 'POST', body }),
    patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>(path, { ...options, method: 'PATCH', body }),
    delete: <T>(path: string, options?: RequestOptions) =>
      request<T>(path, { ...options, method: 'DELETE' }),
  };
}

export const apiClient = createApiClient();
