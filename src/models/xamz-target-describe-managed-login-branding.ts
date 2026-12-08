import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeManagedLoginBranding = {
  AwsCognitoIdentityProviderServiceDescribeManagedLoginBranding:
    "AWSCognitoIdentityProviderService.DescribeManagedLoginBranding",
} as const;
export type XAmzTargetDescribeManagedLoginBranding =
  | (typeof XAmzTargetDescribeManagedLoginBranding)[keyof typeof XAmzTargetDescribeManagedLoginBranding]
  | (string & {});

export const xAmzTargetDescribeManagedLoginBrandingSchema: EnumSchema<XAmzTargetDescribeManagedLoginBranding> =
  s.enumOf<XAmzTargetDescribeManagedLoginBranding>(XAmzTargetDescribeManagedLoginBranding);
