import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumberAttributeConstraintsType = {
  /** The minimum value of an attribute that is of the number data type. */
  minValue?: string;
  /**
   * The maximum length of a number attribute value. Must be a number less than or equal to 2^1023,
   * represented as a string with a length of 131072 characters or fewer.
   */
  maxValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const numberAttributeConstraintsTypeSchema: Schema<NumberAttributeConstraintsType> =
  s.object<NumberAttributeConstraintsType>(
    {
      minValue: s.optional(s.string()),
      maxValue: s.optional(s.string()),
      _keysMap: {
        minValue: "MinValue",
        maxValue: "MaxValue",
      },
    },
    { additionalProperties: s.json() },
  );
