import type { AxiosAdapter, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { handleMockRequest } from '@/shared/api/mock/mockHandler'

function settle(
  config: InternalAxiosRequestConfig,
  status: number,
  data: unknown,
): AxiosResponse {
  const response: AxiosResponse = {
    data,
    status,
    statusText: status === 204 ? 'No Content' : 'OK',
    headers: { 'content-type': 'application/json' },
    config,
    request: {},
  }

  if (status >= 400) {
    const error = Object.assign(new Error(`Mock request failed with status ${status}`), {
      isAxiosError: true,
      name: 'AxiosError',
      config,
      response,
      toJSON: () => ({}),
    })
    throw error
  }

  return response
}

export const mockAdapter: AxiosAdapter = async (config) => {
  await new Promise((resolve) => setTimeout(resolve, 120))
  const result = handleMockRequest(config)
  return settle(config, result.status, result.data)
}
