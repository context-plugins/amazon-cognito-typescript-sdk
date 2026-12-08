import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data format of the values for your attribute. When you choose an AttributeDataType, Amazon
 * Cognito validates the input against the data type. A custom attribute value in your user's ID
 * token is always a string, for example "custom:isMember" : "true" or "custom:YearsAsMember" :
 * "12".
 */
export const AttributeDataType = {
  String: "String",
  Number: "Number",
  DateTime: "DateTime",
  Boolean: "Boolean",
} as const;
export type AttributeDataType = (typeof AttributeDataType)[keyof typeof AttributeDataType] | (string & {});

export const attributeDataTypeSchema: EnumSchema<AttributeDataType> =
  s.enumOf<AttributeDataType>(AttributeDataType);
