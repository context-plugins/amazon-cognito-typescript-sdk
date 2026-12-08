import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidConfigurationException = {
  /** Message returned by InvalidConfigurationException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidConfigurationExceptionSchema: Schema<InvalidConfigurationException> =
  s.object<InvalidConfigurationException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
