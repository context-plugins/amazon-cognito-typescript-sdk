import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of IdP. Either SAML, OIDC, or a named social identity provider. */
export const ProviderTypeIdentityProviderType = {
  Saml: "SAML",
  Facebook: "Facebook",
  Google: "Google",
  LoginWithAmazon: "LoginWithAmazon",
  SignInWithApple: "SignInWithApple",
  Oidc: "OIDC",
} as const;
export type ProviderTypeIdentityProviderType =
  | (typeof ProviderTypeIdentityProviderType)[keyof typeof ProviderTypeIdentityProviderType]
  | (string & {});

export const providerTypeIdentityProviderTypeSchema: EnumSchema<ProviderTypeIdentityProviderType> =
  s.enumOf<ProviderTypeIdentityProviderType>(ProviderTypeIdentityProviderType);
