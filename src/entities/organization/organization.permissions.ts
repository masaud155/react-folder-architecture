import type { OrganizationRole } from './organization.types';

const manageBillingRoles = new Set<OrganizationRole>(['owner', 'admin']);

export function canManageBilling(role: OrganizationRole): boolean {
  return manageBillingRoles.has(role);
}
