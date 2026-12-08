import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateManagedLoginBranding = {
  AwsCognitoIdentityProviderServiceUpdateManagedLoginBranding:
    "AWSCognitoIdentityProviderService.UpdateManagedLoginBranding",
} as const;
export type XAmzTargetUpdateManagedLoginBranding =
  | (typeof XAmzTargetUpdateManagedLoginBranding)[keyof typeof XAmzTargetUpdateManagedLoginBranding]
  | (string & {});

export const xAmzTargetUpdateManagedLoginBrandingSchema: EnumSchema<XAmzTargetUpdateManagedLoginBranding> =
  s.enumOf<XAmzTargetUpdateManagedLoginBranding>(XAmzTargetUpdateManagedLoginBranding);
