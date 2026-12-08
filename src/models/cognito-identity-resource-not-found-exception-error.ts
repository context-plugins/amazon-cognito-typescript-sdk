import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityResourceNotFoundExceptionError = {
  /** The message returned by a ResourceNotFoundException. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityResourceNotFoundExceptionErrorSchema: Schema<CognitoIdentityResourceNotFoundExceptionError> =
  s.object<CognitoIdentityResourceNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
