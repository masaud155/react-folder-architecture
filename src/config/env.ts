export const env = {
  appName: import.meta.env.VITE_APP_NAME ?? 'React Scalable Folder Structure',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
} as const;
