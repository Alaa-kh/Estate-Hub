interface AppConfig {
  apiBaseUrl: string
  appName: string
  apiTimeoutMs: number
  useMockApi: boolean
}

function readEnv(key: keyof ImportMetaEnv): string | undefined {
  return import.meta.env[key]
}

const useMockApi = readEnv('VITE_USE_MOCK_API') === 'true'

export const config: AppConfig = {
  // Mock mode serves responses in-browser (required for static GitHub Pages).
  apiBaseUrl: useMockApi ? '/api' : (readEnv('VITE_API_BASE_URL') ?? '/api'),
  appName: readEnv('VITE_APP_NAME') ?? 'EstateHub',
  apiTimeoutMs: 15_000,
  useMockApi,
}
