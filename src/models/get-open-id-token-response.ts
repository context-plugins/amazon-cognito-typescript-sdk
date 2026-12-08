import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOpenIdTokenResponse = {
  /**
   * A unique identifier in the format REGION:GUID. Note that the IdentityId returned may not match
   * the one passed on input.
   */
  identityId?: string;
  /** An OpenID token, valid for 10 minutes. */
  token?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOpenIdTokenResponseSchema: Schema<GetOpenIdTokenResponse> = s.object<GetOpenIdTokenResponse>(
  {
    identityId: s.optional(s.string()),
    token: s.optional(s.string()),
    _keysMap: {
      identityId: "IdentityId",
      token: "Token",
    },
  },
  { additionalProperties: s.json() },
);
