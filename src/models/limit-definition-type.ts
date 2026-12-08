import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LimitDefinitionType = {
  /** The class of the limit. For API rate limits, this is API_CATEGORY. @default "API_CATEGORY" */
  limitClass?: "API_CATEGORY";
  /**
   * The attributes that identify the specific limit. For API rate limits, specify the Category key
   * with a value like UserAuthentication or UserCreation.
   */
  attributes: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const limitDefinitionTypeSchema: Schema<LimitDefinitionType> = s.object<LimitDefinitionType>(
  {
    limitClass: s.defaulted(s.literal("API_CATEGORY"), "API_CATEGORY"),
    attributes: s.record(s.string(), s.string()),
    _keysMap: {
      limitClass: "LimitClass",
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
