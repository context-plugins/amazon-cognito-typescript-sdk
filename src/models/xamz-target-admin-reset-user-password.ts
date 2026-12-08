import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminResetUserPassword = {
  AwsCognitoIdentityProviderServiceAdminResetUserPassword:
    "AWSCognitoIdentityProviderService.AdminResetUserPassword",
} as const;
export type XAmzTargetAdminResetUserPassword =
  | (typeof XAmzTargetAdminResetUserPassword)[keyof typeof XAmzTargetAdminResetUserPassword]
  | (string & {});

export const xAmzTargetAdminResetUserPasswordSchema: EnumSchema<XAmzTargetAdminResetUserPassword> =
  s.enumOf<XAmzTargetAdminResetUserPassword>(XAmzTargetAdminResetUserPassword);
