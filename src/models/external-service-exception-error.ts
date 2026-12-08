import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExternalServiceExceptionError = {
  /** The message returned by an ExternalServiceException */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalServiceExceptionErrorSchema: Schema<ExternalServiceExceptionError> =
  s.object<ExternalServiceExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
