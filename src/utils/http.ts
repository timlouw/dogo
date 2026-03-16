type HttpMethod = 'GET' | 'POST';

const MAX_RETRIES = 3;
const INITIAL_RETRY_DELAY_MS = 1000;

export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
  ) {
    super(message);
  }
}

interface RequestOptions {
  baseUrl: string;
  cache?: boolean;
  retry?: boolean;
}

const responseCache = new Map<string, unknown>();

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const getRetryDelay = (attempt: number, retryAfter: string | null) =>
  retryAfter ? Number(retryAfter) * 1000 : INITIAL_RETRY_DELAY_MS * Math.pow(2, attempt);

const handleResponse = async <T>(res: Response): Promise<T> => {
  if (!res.ok) {
    const errorBody = await res.json().catch(() => null);
    throw new HttpError(res.status, errorBody?.message ?? res.statusText);
  }

  return (await res.json()) as T;
};

const fetchOnce = async <T>(
  method: HttpMethod,
  url: string,
  headers: Record<string, string>,
  body?: unknown,
): Promise<T> => {
  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  return handleResponse<T>(res);
};

const fetchWithRetry = async <T>(
  method: HttpMethod,
  url: string,
  headers: Record<string, string>,
  body?: unknown,
): Promise<T> => {
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status === 429) {
      if (attempt === MAX_RETRIES) break;
      await wait(getRetryDelay(attempt, res.headers.get('Retry-After')));
      continue;
    }

    return handleResponse<T>(res);
  }

  throw new HttpError(429, 'Too many requests. Please try again later.');
};

const sendRequest = async <TResponse>(
  method: HttpMethod,
  endpoint: string,
  options: RequestOptions,
  body?: unknown,
): Promise<TResponse> => {
  const url = `${options.baseUrl}${endpoint}`;
  const cacheKey = `${method}:${url}`;

  if (options.cache && responseCache.has(cacheKey)) {
    return responseCache.get(cacheKey) as TResponse;
  }

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body) headers['Content-Type'] = 'application/json';

  const send = options.retry ? fetchWithRetry : fetchOnce;
  const data = await send<TResponse>(method, url, headers, body);

  if (options.cache) responseCache.set(cacheKey, data);

  return data;
};



export const GET = <TResponse>(endpoint: string, options: RequestOptions) =>
  sendRequest<TResponse>('GET', endpoint, options);

export const POST = <TResponse>(endpoint: string, body: unknown, options: RequestOptions) =>
  sendRequest<TResponse>('POST', endpoint, options, body);
