import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi = {
  AwsCognitoIdentityProviderServiceAddCustomAttributes:
    "AWSCognitoIdentityProviderService.AddCustomAttributes",
} as const;
export type XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi =
  | (typeof XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi)[keyof typeof XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi]
  | (string & {});

export const xAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApiSchema: EnumSchema<XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi> =
  s.enumOf<XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi>(
    XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi,
  );
