import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteManagedLoginBranding = {
  AwsCognitoIdentityProviderServiceDeleteManagedLoginBranding:
    "AWSCognitoIdentityProviderService.DeleteManagedLoginBranding",
} as const;
export type XAmzTargetDeleteManagedLoginBranding =
  | (typeof XAmzTargetDeleteManagedLoginBranding)[keyof typeof XAmzTargetDeleteManagedLoginBranding]
  | (string & {});

export const xAmzTargetDeleteManagedLoginBrandingSchema: EnumSchema<XAmzTargetDeleteManagedLoginBranding> =
  s.enumOf<XAmzTargetDeleteManagedLoginBranding>(XAmzTargetDeleteManagedLoginBranding);
