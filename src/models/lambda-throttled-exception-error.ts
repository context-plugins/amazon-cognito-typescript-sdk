import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaThrottledExceptionError = {
  /** A message returned when an LambdaThrottledException is thrown */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaThrottledExceptionErrorSchema: Schema<LambdaThrottledExceptionError> =
  s.object<LambdaThrottledExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
