import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCognitoIdentityProviderTermApi = {
  AwsCognitoIdentityProviderServiceCreateTerms: "AWSCognitoIdentityProviderService.CreateTerms",
} as const;
export type XAmzTargetAmazonCognitoIdentityProviderTermApi =
  | (typeof XAmzTargetAmazonCognitoIdentityProviderTermApi)[keyof typeof XAmzTargetAmazonCognitoIdentityProviderTermApi]
  | (string & {});

export const xAmzTargetAmazonCognitoIdentityProviderTermApiSchema: EnumSchema<XAmzTargetAmazonCognitoIdentityProviderTermApi> =
  s.enumOf<XAmzTargetAmazonCognitoIdentityProviderTermApi>(XAmzTargetAmazonCognitoIdentityProviderTermApi);
