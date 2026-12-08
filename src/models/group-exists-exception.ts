import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupExistsException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupExistsExceptionSchema: Schema<GroupExistsException> = s.object<GroupExistsException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
