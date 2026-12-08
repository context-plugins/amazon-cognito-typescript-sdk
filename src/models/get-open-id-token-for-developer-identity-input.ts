import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOpenIdTokenForDeveloperIdentityInput = {
  /** An identity pool ID in the format REGION:GUID. */
  identityPoolId: string;
  /** A unique identifier in the format REGION:GUID. */
  identityId?: string;
  /**
   * A set of optional name-value pairs that map provider names to provider tokens. Each name-value
   * pair represents a user from a public provider or developer provider. If the user is from a
   * developer provider, the name-value pair will follow the syntax "developer_provider_name":
   * "developer_user_identifier". The developer provider is the "domain" by which Cognito will refer
   * to your users; you provided this domain while creating/updating the identity pool. The
   * developer user identifier is an identifier from your backend that uniquely identifies a user.
   * When you create an identity pool, you can speci
   */
  logins: Record<string, string>;
  /** Use this operation to configure attribute mappings for custom providers. */
  principalTags?: Record<string, string>;
  /**
   * The expiration time of the token, in seconds. You can specify a custom expiration time for the
   * token so that you can cache it. If you don't provide an expiration time, the token is valid for
   * 15 minutes. You can exchange the token with Amazon STS for temporary Amazon Web Services
   * credentials, which are valid for a maximum of one hour. The maximum token duration you can set
   * is 24 hours. You should take care in setting the expiration time for a token, as there are
   * significant security implications: an attacker could use a leaked token to access your Amazon
   * Web Services resources for the token's d
   */
  tokenDuration?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOpenIdTokenForDeveloperIdentityInputSchema: Schema<GetOpenIdTokenForDeveloperIdentityInput> =
  s.object<GetOpenIdTokenForDeveloperIdentityInput>(
    {
      identityPoolId: s.string(),
      identityId: s.optional(s.string()),
      logins: s.record(s.string(), s.string()),
      principalTags: s.optional(s.record(s.string(), s.string())),
      tokenDuration: s.optional(s.int()),
      _keysMap: {
        identityPoolId: "IdentityPoolId",
        identityId: "IdentityId",
        logins: "Logins",
        principalTags: "PrincipalTags",
        tokenDuration: "TokenDuration",
      },
    },
    { additionalProperties: s.json() },
  );
