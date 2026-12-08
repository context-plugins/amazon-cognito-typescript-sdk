import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientAuthenticationResultTypeSchema,
  type ClientAuthenticationResultType,
} from "./client-authentication-result-type.js";

export type GetClientTokenResponse = {
  clientAuthenticationResult?: ClientAuthenticationResultType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClientTokenResponseSchema: Schema<GetClientTokenResponse> = s.object<GetClientTokenResponse>(
  {
    clientAuthenticationResult: s.optional(s.lazy(() => clientAuthenticationResultTypeSchema)),
    _keysMap: {
      clientAuthenticationResult: "ClientAuthenticationResult",
    },
  },
  { additionalProperties: s.json() },
);
