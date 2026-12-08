import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityConcurrentModificationException = {
  /** The message returned by a ConcurrentModificationException. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityConcurrentModificationExceptionSchema: Schema<CognitoIdentityConcurrentModificationException> =
  s.object<CognitoIdentityConcurrentModificationException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
