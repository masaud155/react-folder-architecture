import type { ReactNode } from 'react';

import { DashboardOverview } from '@/features/dashboard';

export type AppRoute = {
  path: string;
  label: string;
  element: ReactNode;
};

export const routes = [
  {
    path: '/',
    label: 'Dashboard',
    element: <DashboardOverview />,
  },
] satisfies AppRoute[];
