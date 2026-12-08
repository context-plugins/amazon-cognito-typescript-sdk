import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalErrorExceptionError = {
  /** The message returned when Amazon Cognito throws an internal error exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalErrorExceptionErrorSchema: Schema<InternalErrorExceptionError> =
  s.object<InternalErrorExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
