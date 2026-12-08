import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ForbiddenException = {
  /**
   * The message returned when WAF doesn't allow your request based on a web ACL that's associated
   * with your user pool.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forbiddenExceptionSchema: Schema<ForbiddenException> = s.object<ForbiddenException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
