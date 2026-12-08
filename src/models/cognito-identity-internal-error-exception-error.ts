import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityInternalErrorExceptionError = {
  /** The message returned by an InternalErrorException. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityInternalErrorExceptionErrorSchema: Schema<CognitoIdentityInternalErrorExceptionError> =
  s.object<CognitoIdentityInternalErrorExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
