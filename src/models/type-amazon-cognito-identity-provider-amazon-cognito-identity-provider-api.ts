import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of issuer configuration. Determines the token issuing behavior for the user pool.
 * ORIGINAL The original issuer configuration for user pools. The issuer URL is hosted in the user
 * pool’s region and provides OIDC endpoints specific to that region. Original issuers have the
 * format of https://cognito-idp.[region].amazonaws.com/[userPoolId] UPDATED Recommended for all
 * user pools, including for multi-Region replication. Updated issuers host the same JWKS content in
 * multiple regions, resulting in improved resilience and efficiency. Updated issuers have the
 * format of https://issuer-cognito-idp
 */
export const TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi = {
  Original: "ORIGINAL",
  Updated: "UPDATED",
} as const;
export type TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi =
  | (typeof TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi)[keyof typeof TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi]
  | (string & {});

export const typeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApiSchema: EnumSchema<TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi> =
  s.enumOf<TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi>(
    TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi,
  );
