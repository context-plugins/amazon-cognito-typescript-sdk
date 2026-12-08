import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityNotAuthorizedExceptionError = {
  /** The message returned by a NotAuthorizedException */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityNotAuthorizedExceptionErrorSchema: Schema<CognitoIdentityNotAuthorizedExceptionError> =
  s.object<CognitoIdentityNotAuthorizedExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
