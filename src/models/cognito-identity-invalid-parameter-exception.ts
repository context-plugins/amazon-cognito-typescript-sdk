import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityInvalidParameterException = {
  /** The message returned by an InvalidParameterException. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityInvalidParameterExceptionSchema: Schema<CognitoIdentityInvalidParameterException> =
  s.object<CognitoIdentityInvalidParameterException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
