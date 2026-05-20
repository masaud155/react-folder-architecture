import { Card } from '@/shared/ui/Card';

import { useBillingPlan } from '../hooks/useBillingPlan';

export function BillingSummary() {
  const plan = useBillingPlan();

  return (
    <Card title="Billing">
      <p>Your current plan is {plan}.</p>
    </Card>
  );
}
