import { httpClient } from '@/lib/http';

import type { DashboardMetric } from '../types/dashboard.types';

export async function getDashboardMetrics(): Promise<DashboardMetric[]> {
  return httpClient.get<DashboardMetric[]>('/dashboard/metrics');
}
