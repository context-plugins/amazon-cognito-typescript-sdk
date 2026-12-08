import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcrLevelConfigType = {
  /**
   * The custom name for this authentication context class reference (ACR) level. This value is the
   * URI that Amazon Cognito reports in the acr token claim when a user meets this level. The name
   * must be unique across all levels in the user pool, including default names.
   */
  acrValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acrLevelConfigTypeSchema: Schema<AcrLevelConfigType> = s.object<AcrLevelConfigType>(
  {
    acrValue: s.string(),
    _keysMap: {
      acrValue: "AcrValue",
    },
  },
  { additionalProperties: s.json() },
);
