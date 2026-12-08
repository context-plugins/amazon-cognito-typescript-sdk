import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityResourceNotFoundException = {
  /** The message returned by a ResourceNotFoundException. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityResourceNotFoundExceptionSchema: Schema<CognitoIdentityResourceNotFoundException> =
  s.object<CognitoIdentityResourceNotFoundException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
