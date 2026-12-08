import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateIdentityProvider = {
  AwsCognitoIdentityProviderServiceCreateIdentityProvider:
    "AWSCognitoIdentityProviderService.CreateIdentityProvider",
} as const;
export type XAmzTargetCreateIdentityProvider =
  | (typeof XAmzTargetCreateIdentityProvider)[keyof typeof XAmzTargetCreateIdentityProvider]
  | (string & {});

export const xAmzTargetCreateIdentityProviderSchema: EnumSchema<XAmzTargetCreateIdentityProvider> =
  s.enumOf<XAmzTargetCreateIdentityProvider>(XAmzTargetCreateIdentityProvider);
