import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TooManyRequestsException = {
  /** The message returned when the Amazon Cognito service returns a too many requests exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tooManyRequestsExceptionSchema: Schema<TooManyRequestsException> =
  s.object<TooManyRequestsException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
