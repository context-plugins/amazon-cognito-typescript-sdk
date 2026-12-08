import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeatureUnavailableInTierException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featureUnavailableInTierExceptionSchema: Schema<FeatureUnavailableInTierException> =
  s.object<FeatureUnavailableInTierException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
