import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetOpenIdTokenForDeveloperIdentityResponse = {
  /** A unique identifier in the format REGION:GUID. */
  identityId?: string;
  /** An OpenID token. */
  token?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOpenIdTokenForDeveloperIdentityResponseSchema: Schema<GetOpenIdTokenForDeveloperIdentityResponse> =
  s.object<GetOpenIdTokenForDeveloperIdentityResponse>(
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
