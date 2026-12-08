import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cognitoIdentityProviderSchema, type CognitoIdentityProvider } from "./cognito-identity-provider.js";

export type CreateIdentityPoolInput = {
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
  /**
   * The "domain" by which Cognito will refer to your users. This name acts as a placeholder that
   * allows your backend and the Cognito service to communicate about the developer provider. For
   * the DeveloperProviderName, you can use letters as well as period (.), underscore (_), and dash
   * (-). Once you have set a developer provider name, you cannot change it. Please take care in
   * setting this parameter.
   */
  developerProviderName?: string;
  /** The Amazon Resource Names (ARN) of the OpenID Connect providers. */
  openIdConnectProviderArNs?: string[];
  /** An array of Amazon Cognito user pools and their client IDs. */
  cognitoIdentityProviders?: CognitoIdentityProvider[];
  /** An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool. */
  samlProviderArNs?: string[];
  /**
   * Tags to assign to the identity pool. A tag is a label that you can apply to identity pools to
   * categorize and manage them in different ways, such as by purpose, owner, environment, or other
   * criteria.
   */
  identityPoolTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIdentityPoolInputSchema: Schema<CreateIdentityPoolInput> =
  s.object<CreateIdentityPoolInput>(
    {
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
