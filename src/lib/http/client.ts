import { env } from '@/config/env';

import { HttpError } from './errors';

type RequestOptions = RequestInit & {
  token?: string;
};

async function request<TResponse>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<TResponse> {
  const { headers, token, ...requestOptions } = options;
  const requestHeaders = new Headers(headers);

  requestHeaders.set('Content-Type', 'application/json');

  if (token) {
    requestHeaders.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${env.apiBaseUrl}${endpoint}`, {
    ...requestOptions,
    headers: requestHeaders,
  });

  if (!response.ok) {
    throw new HttpError(response.statusText, response.status);
  }

  return response.json() as Promise<TResponse>;
}

export const httpClient = {
  get: <TResponse>(endpoint: string, options?: RequestOptions) =>
    request<TResponse>(endpoint, { ...options, method: 'GET' }),
  post: <TResponse>(endpoint: string, body: unknown, options?: RequestOptions) =>
    request<TResponse>(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    }),
};
