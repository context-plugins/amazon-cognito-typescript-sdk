import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidLambdaFunctionOutputExceptionError = {
  /** A message returned when an InvalidLambdaFunctionOutputException occurs */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidLambdaFunctionOutputExceptionErrorSchema: Schema<InvalidLambdaFunctionOutputExceptionError> =
  s.object<InvalidLambdaFunctionOutputExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
