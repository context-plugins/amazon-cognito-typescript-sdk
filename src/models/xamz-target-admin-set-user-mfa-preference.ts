import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminSetUserMfaPreference = {
  AwsCognitoIdentityProviderServiceAdminSetUserMfaPreference:
    "AWSCognitoIdentityProviderService.AdminSetUserMFAPreference",
} as const;
export type XAmzTargetAdminSetUserMfaPreference =
  | (typeof XAmzTargetAdminSetUserMfaPreference)[keyof typeof XAmzTargetAdminSetUserMfaPreference]
  | (string & {});

export const xAmzTargetAdminSetUserMfaPreferenceSchema: EnumSchema<XAmzTargetAdminSetUserMfaPreference> =
  s.enumOf<XAmzTargetAdminSetUserMfaPreference>(XAmzTargetAdminSetUserMfaPreference);
