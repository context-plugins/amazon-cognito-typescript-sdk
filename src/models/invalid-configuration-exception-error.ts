import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidConfigurationExceptionError = {
  /** Message returned by InvalidConfigurationException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidConfigurationExceptionErrorSchema: Schema<InvalidConfigurationExceptionError> =
  s.object<InvalidConfigurationExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
