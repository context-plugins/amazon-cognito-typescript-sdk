import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cognitoIdentityProviderSchema, type CognitoIdentityProvider } from "./cognito-identity-provider.js";

export type IdentityPool = {
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId: string;
  /** A string that you provide. */
  identityPoolName: string;
  /** TRUE if the identity pool supports unauthenticated logins. */
  allowUnauthenticatedIdentities: boolean;
  /**
   * Enables or disables the Basic (Classic) authentication flow. For more information, see Identity
   * Pools (Federated Identities) Authentication Flow in the Amazon Cognito Developer Guide.
   */
  allowClassicFlow?: boolean;
  /** Optional key:value pairs mapping provider names to provider app IDs. */
  supportedLoginProviders?: Record<string, string>;
  /** The "domain" by which Cognito will refer to your users. */
  developerProviderName?: string;
  /** The ARNs of the OpenID Connect providers. */
  openIdConnectProviderArNs?: string[];
  /** A list representing an Amazon Cognito user pool and its client ID. */
  cognitoIdentityProviders?: CognitoIdentityProvider[];
  /** An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool. */
  samlProviderArNs?: string[];
  /**
   * The tags that are assigned to the identity pool. A tag is a label that you can apply to
   * identity pools to categorize and manage them in different ways, such as by purpose, owner,
   * environment, or other criteria.
   */
  identityPoolTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityPoolSchema: Schema<IdentityPool> = s.object<IdentityPool>(
  {
    identityPoolId: s.string(),
    identityPoolName: s.string(),
    allowUnauthenticatedIdentities: s.boolean(),
    allowClassicFlow: s.optional(s.boolean()),
    supportedLoginProviders: s.optional(s.record(s.string(), s.string())),
    developerProviderName: s.optional(s.string()),
    openIdConnectProviderArNs: s.optional(s.array(s.string())),
    cognitoIdentityProviders: s.optional(s.array(s.lazy(() => cognitoIdentityProviderSchema))),
    samlProviderArNs: s.optional(s.array(s.string())),
    identityPoolTags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      identityPoolId: "IdentityPoolId",
      identityPoolName: "IdentityPoolName",
      allowUnauthenticatedIdentities: "AllowUnauthenticatedIdentities",
      allowClassicFlow: "AllowClassicFlow",
      supportedLoginProviders: "SupportedLoginProviders",
      developerProviderName: "DeveloperProviderName",
      openIdConnectProviderArNs: "OpenIdConnectProviderARNs",
      cognitoIdentityProviders: "CognitoIdentityProviders",
      samlProviderArNs: "SamlProviderARNs",
      identityPoolTags: "IdentityPoolTags",
    },
  },
  { additionalProperties: s.json() },
);
