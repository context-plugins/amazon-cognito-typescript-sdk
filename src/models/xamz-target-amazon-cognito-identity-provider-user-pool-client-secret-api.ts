import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi = {
  AwsCognitoIdentityProviderServiceAddUserPoolClientSecret:
    "AWSCognitoIdentityProviderService.AddUserPoolClientSecret",
} as const;
export type XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi =
  | (typeof XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi)[keyof typeof XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi]
  | (string & {});

export const xAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApiSchema: EnumSchema<XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi> =
  s.enumOf<XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi>(
    XAmzTargetAmazonCognitoIdentityProviderUserPoolClientSecretApi,
  );
