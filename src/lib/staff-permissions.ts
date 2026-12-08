export function canManageStaffStatus(hasAdminRole: boolean, roleLookupFailed: boolean): boolean {
  return hasAdminRole && !roleLookupFailed;
}