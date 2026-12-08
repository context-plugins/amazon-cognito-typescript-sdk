import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminSetUserPassword = {
  AwsCognitoIdentityProviderServiceAdminSetUserPassword:
    "AWSCognitoIdentityProviderService.AdminSetUserPassword",
} as const;
export type XAmzTargetAdminSetUserPassword =
  | (typeof XAmzTargetAdminSetUserPassword)[keyof typeof XAmzTargetAdminSetUserPassword]
  | (string & {});

export const xAmzTargetAdminSetUserPasswordSchema: EnumSchema<XAmzTargetAdminSetUserPassword> =
  s.enumOf<XAmzTargetAdminSetUserPassword>(XAmzTargetAdminSetUserPassword);
