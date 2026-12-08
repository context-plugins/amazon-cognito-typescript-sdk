import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetUserMfaPreference = {
  AwsCognitoIdentityProviderServiceSetUserMfaPreference:
    "AWSCognitoIdentityProviderService.SetUserMFAPreference",
} as const;
export type XAmzTargetSetUserMfaPreference =
  | (typeof XAmzTargetSetUserMfaPreference)[keyof typeof XAmzTargetSetUserMfaPreference]
  | (string & {});

export const xAmzTargetSetUserMfaPreferenceSchema: EnumSchema<XAmzTargetSetUserMfaPreference> =
  s.enumOf<XAmzTargetSetUserMfaPreference>(XAmzTargetSetUserMfaPreference);
