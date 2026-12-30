export type GrowerLinkRole =
  | 'COMPANY_ADMIN'
  | 'FIELD_OFFICER'
  | 'COOP_MANAGER'
  | 'CONTRACT_OFFICER'
  | 'WAREHOUSE_KEEPER'
  | 'GROWER';

export type DataScopeLevel = 'COMPANY' | 'REGION' | 'COOP' | 'SELF';

export interface AuthUser {
  id: string;
  tenantId: string;
  fullName: string;
  phone?: string;
  email?: string;
  role: GrowerLinkRole;
  permissions: string[];
  scope: {
    level: DataScopeLevel;
    orgUnitIds: string[];
    coopId?: string;
    growerId?: string;
  };
}
