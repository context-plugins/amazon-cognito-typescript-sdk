import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidParameterExceptionError = {
  /** The message returned when the Amazon Cognito service throws an invalid parameter exception. */
  message?: string;
  /** The reason code of the exception. */
  reasonCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidParameterExceptionErrorSchema: Schema<InvalidParameterExceptionError> =
  s.object<InvalidParameterExceptionError>(
    {
      message: s.optional(s.string()),
      reasonCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
