import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi = {
  AwsCognitoIdentityProviderServiceCreateManagedLoginBranding:
    "AWSCognitoIdentityProviderService.CreateManagedLoginBranding",
} as const;
export type XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi =
  | (typeof XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi)[keyof typeof XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi]
  | (string & {});

export const xAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApiSchema: EnumSchema<XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi> =
  s.enumOf<XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi>(
    XAmzTargetAmazonCognitoIdentityProviderManagedLoginBrandingApi,
  );
