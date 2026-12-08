import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of IdP that you want to add. Amazon Cognito supports OIDC, SAML 2.0, Login With Amazon,
 * Sign In With Apple, Google, and Facebook IdPs.
 */
export const ProviderType = {
  Saml: "SAML",
  Facebook: "Facebook",
  Google: "Google",
  LoginWithAmazon: "LoginWithAmazon",
  SignInWithApple: "SignInWithApple",
  Oidc: "OIDC",
} as const;
export type ProviderType = (typeof ProviderType)[keyof typeof ProviderType] | (string & {});

export const providerTypeSchema: EnumSchema<ProviderType> = s.enumOf<ProviderType>(ProviderType);
