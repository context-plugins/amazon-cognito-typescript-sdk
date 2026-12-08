import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AliasExistsException = {
  /**
   * The message that Amazon Cognito sends to the user when the value of an alias attribute is
   * already linked to another user profile.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aliasExistsExceptionSchema: Schema<AliasExistsException> = s.object<AliasExistsException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
