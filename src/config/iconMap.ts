export const iconMap = {
  dashboard: 'dashboard',
  settings: 'settings',
  user: 'user',
  billing: 'billing',
} as const;

export type IconName = keyof typeof iconMap;
