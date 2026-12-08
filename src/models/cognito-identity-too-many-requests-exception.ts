import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityTooManyRequestsException = {
  /** Message returned by a TooManyRequestsException */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityTooManyRequestsExceptionSchema: Schema<CognitoIdentityTooManyRequestsException> =
  s.object<CognitoIdentityTooManyRequestsException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
