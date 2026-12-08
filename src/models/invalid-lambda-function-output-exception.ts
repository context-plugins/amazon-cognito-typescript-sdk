import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidLambdaFunctionOutputException = {
  /** A message returned when an InvalidLambdaFunctionOutputException occurs */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidLambdaFunctionOutputExceptionSchema: Schema<InvalidLambdaFunctionOutputException> =
  s.object<InvalidLambdaFunctionOutputException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
