import { createDashboardMetric } from '../utils/dashboard.utils';

export function useDashboardMetrics() {
  return [
    createDashboardMetric({
      label: 'Architecture',
      value: 'Feature based',
      description: 'Business features stay isolated and easy to move.',
    }),
    createDashboardMetric({
      label: 'TypeScript',
      value: 'Strict',
      description: 'The template enables strict compiler guarantees.',
    }),
    createDashboardMetric({
      label: 'Tooling',
      value: 'Vite',
      description: 'Fast local development and production builds.',
    }),
  ];
}
