import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the provider, for example SAML. Amazon Cognito supports SAML 2.0, OIDC, and social
 * IdPs. User pools list supported social IdPs by name in this response parameter: Facebook, Google,
 * Login with Amazon, and Sign in with Apple.
 */
export const ProviderTypeProviderDescription = {
  Saml: "SAML",
  Facebook: "Facebook",
  Google: "Google",
  LoginWithAmazon: "LoginWithAmazon",
  SignInWithApple: "SignInWithApple",
  Oidc: "OIDC",
} as const;
export type ProviderTypeProviderDescription =
  | (typeof ProviderTypeProviderDescription)[keyof typeof ProviderTypeProviderDescription]
  | (string & {});

export const providerTypeProviderDescriptionSchema: EnumSchema<ProviderTypeProviderDescription> =
  s.enumOf<ProviderTypeProviderDescription>(ProviderTypeProviderDescription);
