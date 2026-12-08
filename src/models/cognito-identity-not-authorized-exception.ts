import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityNotAuthorizedException = {
  /** The message returned by a NotAuthorizedException */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityNotAuthorizedExceptionSchema: Schema<CognitoIdentityNotAuthorizedException> =
  s.object<CognitoIdentityNotAuthorizedException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
