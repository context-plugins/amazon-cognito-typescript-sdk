import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  providerTypeIdentityProviderTypeSchema,
  type ProviderTypeIdentityProviderType,
} from "./provider-type-identity-provider-type.js";

export type IdentityProviderType = {
  /** The ID of the user pool associated with the IdP. */
  userPoolId?: string;
  /** A friendly name for the IdP. */
  providerName?: string;
  /** The type of IdP. Either SAML, OIDC, or a named social identity provider. */
  providerType?: ProviderTypeIdentityProviderType;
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
  /** A mapping of IdP attributes to standard and custom user pool attributes. */
  attributeMapping?: Record<string, string>;
  /**
   * A list of IdP identifiers. IdP identifiers are strings that represent friendly names or domain
   * names of IdPs, for example MyIdP or auth.example.com. You can choose to route user
   * authorization requests to the right IdP with either IdP identifiers or IdP names. For more
   * information, see identity_provider and idp_identifier at Authorize endpoint.
   */
  idpIdentifiers?: string[];
  /**
   * A mapping between the authentication context class reference (ACR) levels of your user pool and
   * the ACR values of the external OpenID Connect (OIDC) identity provider (IdP), so that your
   * application gets a consistent step-up experience regardless of which IdP authenticated the
   * user. The map is keyed by level, from Level1 through Level4.
   */
  acrMapping?: Record<string, string>;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  lastModifiedDate?: Date;
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityProviderTypeSchema: Schema<IdentityProviderType> = s.object<IdentityProviderType>(
  {
    userPoolId: s.optional(s.string()),
    providerName: s.optional(s.string()),
    providerType: s.optional(s.lazy(() => providerTypeIdentityProviderTypeSchema)),
    providerDetails: s.optional(s.record(s.string(), s.string())),
    attributeMapping: s.optional(s.record(s.string(), s.string())),
    idpIdentifiers: s.optional(s.array(s.string())),
    acrMapping: s.optional(s.record(s.string(), s.string())),
    lastModifiedDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    _keysMap: {
      userPoolId: "UserPoolId",
      providerName: "ProviderName",
      providerType: "ProviderType",
      providerDetails: "ProviderDetails",
      attributeMapping: "AttributeMapping",
      idpIdentifiers: "IdpIdentifiers",
      acrMapping: "AcrMapping",
      lastModifiedDate: "LastModifiedDate",
      creationDate: "CreationDate",
    },
  },
  { additionalProperties: s.json() },
);
