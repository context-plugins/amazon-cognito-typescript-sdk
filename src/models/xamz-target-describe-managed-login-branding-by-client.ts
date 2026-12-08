import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeManagedLoginBrandingByClient = {
  AwsCognitoIdentityProviderServiceDescribeManagedLoginBrandingByClient:
    "AWSCognitoIdentityProviderService.DescribeManagedLoginBrandingByClient",
} as const;
export type XAmzTargetDescribeManagedLoginBrandingByClient =
  | (typeof XAmzTargetDescribeManagedLoginBrandingByClient)[keyof typeof XAmzTargetDescribeManagedLoginBrandingByClient]
  | (string & {});

export const xAmzTargetDescribeManagedLoginBrandingByClientSchema: EnumSchema<XAmzTargetDescribeManagedLoginBrandingByClient> =
  s.enumOf<XAmzTargetDescribeManagedLoginBrandingByClient>(XAmzTargetDescribeManagedLoginBrandingByClient);
