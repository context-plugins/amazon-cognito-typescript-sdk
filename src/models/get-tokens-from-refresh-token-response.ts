import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationResultTypeSchema,
  type AuthenticationResultType,
} from "./authentication-result-type.js";

export type GetTokensFromRefreshTokenResponse = {
  authenticationResult?: AuthenticationResultType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTokensFromRefreshTokenResponseSchema: Schema<GetTokensFromRefreshTokenResponse> =
  s.object<GetTokensFromRefreshTokenResponse>(
    {
      authenticationResult: s.optional(s.lazy(() => authenticationResultTypeSchema)),
      _keysMap: {
        authenticationResult: "AuthenticationResult",
      },
    },
    { additionalProperties: s.json() },
  );
