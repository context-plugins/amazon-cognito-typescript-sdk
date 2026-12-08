import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidLambdaResponseException = {
  /** The message returned when Amazon Cognito throws an invalid Lambda response exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidLambdaResponseExceptionSchema: Schema<InvalidLambdaResponseException> =
  s.object<InvalidLambdaResponseException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
