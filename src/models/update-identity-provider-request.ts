import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateIdentityProviderRequest = {
  /** The Id of the user pool where you want to update your IdP. */
  userPoolId: string;
  /**
   * The name of the IdP that you want to update. You can pass the identity provider name in the
   * identity_provider query parameter of requests to the Authorize endpoint to silently redirect to
   * sign-in with the associated IdP.
   */
  providerName: string;
  /**
   * The scopes, URLs, and identifiers for your external identity provider. The following examples
   * describe the provider detail keys for each IdP type. These values and their schema are subject
   * to change. Social IdP authorize_scopes values must match the values listed here. OpenID Connect
   * (OIDC) Amazon Cognito accepts the following elements when it can't discover endpoint URLs from
   * oidc_issuer: attributes_url, authorize_url, jwks_uri, token_url. Create or update request:
   * "ProviderDetails": { "attributes_request_method": "GET", "attributes_url":
   * "https://auth.example.com/userInfo", "authorize_scopes
   */
  providerDetails?: Record<string, string>;
  /**
   * A mapping of IdP attributes to standard and custom user pool attributes. Specify a user pool
   * attribute as the key of the key-value pair, and the IdP attribute claim name as the value.
   */
  attributeMapping?: Record<string, string>;
  /**
   * An array of IdP identifiers, for example "IdPIdentifiers": [ "MyIdP", "MyIdP2" ]. Identifiers
   * are friendly names that you can pass in the idp_identifier query parameter of requests to the
   * Authorize endpoint to silently redirect to sign-in with the associated IdP. Identifiers in a
   * domain format also enable the use of email-address matching with SAML providers.
   */
  idpIdentifiers?: string[];
  /**
   * A mapping between the authentication context class reference (ACR) levels of your user pool and
   * the ACR values of the external OpenID Connect (OIDC) identity provider (IdP). This mapping has
   * the same behavior as it does when you create an identity provider. Only OIDC IdPs support ACR
   * mapping. Setting AcrMapping is available in all feature plans. It isn't restricted to the
   * Essentials or Plus feature plan.
   */
  acrMapping?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateIdentityProviderRequestSchema: Schema<UpdateIdentityProviderRequest> =
  s.object<UpdateIdentityProviderRequest>(
    {
      userPoolId: s.string(),
      providerName: s.string(),
      providerDetails: s.optional(s.record(s.string(), s.string())),
      attributeMapping: s.optional(s.record(s.string(), s.string())),
      idpIdentifiers: s.optional(s.array(s.string())),
      acrMapping: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        userPoolId: "UserPoolId",
        providerName: "ProviderName",
        providerDetails: "ProviderDetails",
        attributeMapping: "AttributeMapping",
        idpIdentifiers: "IdpIdentifiers",
        acrMapping: "AcrMapping",
      },
    },
    { additionalProperties: s.json() },
  );
