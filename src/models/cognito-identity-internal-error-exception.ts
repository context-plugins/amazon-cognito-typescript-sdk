import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityInternalErrorException = {
  /** The message returned by an InternalErrorException. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityInternalErrorExceptionSchema: Schema<CognitoIdentityInternalErrorException> =
  s.object<CognitoIdentityInternalErrorException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
