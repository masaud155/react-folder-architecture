import { httpClient } from '@/lib/http';

import type { Invoice } from '../types/billing.types';

export async function getInvoices(): Promise<Invoice[]> {
  return httpClient.get<Invoice[]>('/billing/invoices');
}
