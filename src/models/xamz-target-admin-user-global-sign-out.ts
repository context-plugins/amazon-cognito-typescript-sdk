import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminUserGlobalSignOut = {
  AwsCognitoIdentityProviderServiceAdminUserGlobalSignOut:
    "AWSCognitoIdentityProviderService.AdminUserGlobalSignOut",
} as const;
export type XAmzTargetAdminUserGlobalSignOut =
  | (typeof XAmzTargetAdminUserGlobalSignOut)[keyof typeof XAmzTargetAdminUserGlobalSignOut]
  | (string & {});

export const xAmzTargetAdminUserGlobalSignOutSchema: EnumSchema<XAmzTargetAdminUserGlobalSignOut> =
  s.enumOf<XAmzTargetAdminUserGlobalSignOut>(XAmzTargetAdminUserGlobalSignOut);
