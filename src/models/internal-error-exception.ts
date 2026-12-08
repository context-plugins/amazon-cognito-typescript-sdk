import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalErrorException = {
  /** The message returned when Amazon Cognito throws an internal error exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalErrorExceptionSchema: Schema<InternalErrorException> = s.object<InternalErrorException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
