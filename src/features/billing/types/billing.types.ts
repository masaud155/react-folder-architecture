export type BillingPlan = 'free' | 'pro' | 'enterprise';

export type Invoice = {
  id: string;
  amountCents: number;
  issuedAt: string;
  status: 'draft' | 'paid' | 'void';
};
