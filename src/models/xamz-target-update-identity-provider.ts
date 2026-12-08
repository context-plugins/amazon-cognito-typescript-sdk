import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateIdentityProvider = {
  AwsCognitoIdentityProviderServiceUpdateIdentityProvider:
    "AWSCognitoIdentityProviderService.UpdateIdentityProvider",
} as const;
export type XAmzTargetUpdateIdentityProvider =
  | (typeof XAmzTargetUpdateIdentityProvider)[keyof typeof XAmzTargetUpdateIdentityProvider]
  | (string & {});

export const xAmzTargetUpdateIdentityProviderSchema: EnumSchema<XAmzTargetUpdateIdentityProvider> =
  s.enumOf<XAmzTargetUpdateIdentityProvider>(XAmzTargetUpdateIdentityProvider);
