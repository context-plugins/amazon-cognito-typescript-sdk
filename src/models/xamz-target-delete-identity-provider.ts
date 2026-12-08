import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteIdentityProvider = {
  AwsCognitoIdentityProviderServiceDeleteIdentityProvider:
    "AWSCognitoIdentityProviderService.DeleteIdentityProvider",
} as const;
export type XAmzTargetDeleteIdentityProvider =
  | (typeof XAmzTargetDeleteIdentityProvider)[keyof typeof XAmzTargetDeleteIdentityProvider]
  | (string & {});

export const xAmzTargetDeleteIdentityProviderSchema: EnumSchema<XAmzTargetDeleteIdentityProvider> =
  s.enumOf<XAmzTargetDeleteIdentityProvider>(XAmzTargetDeleteIdentityProvider);
