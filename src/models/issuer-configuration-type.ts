import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApiSchema,
  type TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi,
} from "./type-amazon-cognito-identity-provider-amazon-cognito-identity-provider-api.js";

export type IssuerConfigurationType = {
  /**
   * The type of issuer configuration. Determines the token issuing behavior for the user pool.
   * ORIGINAL The original issuer configuration for user pools. The issuer URL is hosted in the user
   * pool’s region and provides OIDC endpoints specific to that region. Original issuers have the
   * format of https://cognito-idp.[region].amazonaws.com/[userPoolId] UPDATED Recommended for all
   * user pools, including for multi-Region replication. Updated issuers host the same JWKS content
   * in multiple regions, resulting in improved resilience and efficiency. Updated issuers have the
   * format of https://issuer-cognito-idp
   */
  type?: TypeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const issuerConfigurationTypeSchema: Schema<IssuerConfigurationType> =
  s.object<IssuerConfigurationType>(
    {
      type: s.optional(s.lazy(() => typeAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApiSchema)),
      _keysMap: {
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
