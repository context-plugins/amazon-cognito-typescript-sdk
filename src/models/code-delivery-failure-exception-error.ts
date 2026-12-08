import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeDeliveryFailureExceptionError = {
  /** The message sent when a verification code fails to deliver successfully. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeDeliveryFailureExceptionErrorSchema: Schema<CodeDeliveryFailureExceptionError> =
  s.object<CodeDeliveryFailureExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
