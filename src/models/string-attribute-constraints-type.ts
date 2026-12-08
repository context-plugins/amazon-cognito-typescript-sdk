import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StringAttributeConstraintsType = {
  /** The minimum length of a string attribute value. */
  minLength?: string;
  /**
   * The maximum length of a string attribute value. Must be a number less than or equal to 2^1023,
   * represented as a string with a length of 131072 characters or fewer.
   */
  maxLength?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringAttributeConstraintsTypeSchema: Schema<StringAttributeConstraintsType> =
  s.object<StringAttributeConstraintsType>(
    {
      minLength: s.optional(s.string()),
      maxLength: s.optional(s.string()),
      _keysMap: {
        minLength: "MinLength",
        maxLength: "MaxLength",
      },
    },
    { additionalProperties: s.json() },
  );
