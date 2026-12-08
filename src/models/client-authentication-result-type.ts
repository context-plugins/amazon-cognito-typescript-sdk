import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientAuthenticationResultType = {
  /**
   * The access token for the requested app client. Present this token to a resource server to
   * authorize a request, using the scopes granted in the token.
   */
  accessToken?: string;
  /** The number of seconds until the access token expires. */
  expiresIn?: number;
  /** The type of the token. For example, Bearer. */
  tokenType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientAuthenticationResultTypeSchema: Schema<ClientAuthenticationResultType> =
  s.object<ClientAuthenticationResultType>(
    {
      accessToken: s.optional(s.string()),
      expiresIn: s.optional(s.int()),
      tokenType: s.optional(s.string()),
      _keysMap: {
        accessToken: "AccessToken",
        expiresIn: "ExpiresIn",
        tokenType: "TokenType",
      },
    },
    { additionalProperties: s.json() },
  );
