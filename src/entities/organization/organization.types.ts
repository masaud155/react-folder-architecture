export type OrganizationRole = 'owner' | 'admin' | 'member';

export type Organization = {
  id: string;
  name: string;
  role: OrganizationRole;
};
