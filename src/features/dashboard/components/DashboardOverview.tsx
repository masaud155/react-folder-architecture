import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';

import { useDashboardMetrics } from '../hooks/useDashboardMetrics';

export function DashboardOverview() {
  const metrics = useDashboardMetrics();

  return (
    <section className="dashboard-overview" aria-labelledby="dashboard-title">
      <div className="dashboard-copy">
        <h2 id="dashboard-title">Scalable React architecture</h2>
        <p>
          A clean starting point for professional React applications with strict
          TypeScript, feature isolation, reusable shared code, and low-level
          infrastructure boundaries.
        </p>
        <Button>Start building</Button>
      </div>

      <div className="metric-grid">
        {metrics.map((metric) => (
          <Card key={metric.label} title={metric.label}>
            <strong>{metric.value}</strong>
            <p>{metric.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
