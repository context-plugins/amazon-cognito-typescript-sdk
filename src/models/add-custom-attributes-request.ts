import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaAttributeTypeSchema, type SchemaAttributeType } from "./schema-attribute-type.js";

export type AddCustomAttributesRequest = {
  /** The ID of the user pool where you want to add custom attributes. */
  userPoolId: string;
  /**
   * An array of custom attribute names and other properties. Sets the following characteristics:
   * AttributeDataType The expected data type. Can be a string, a number, a date and time, or a
   * boolean. Mutable If true, you can grant app clients write access to the attribute value. If
   * false, the attribute value can only be set up on sign-up or administrator creation of users.
   * Name The attribute name. For an attribute like custom:myAttribute, enter myAttribute for this
   * field. Required When true, users who sign up or are created must set a value for the attribute.
   * NumberAttributeConstraints The minimum an
   */
  customAttributes: SchemaAttributeType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addCustomAttributesRequestSchema: Schema<AddCustomAttributesRequest> =
  s.object<AddCustomAttributesRequest>(
    {
      userPoolId: s.string(),
      customAttributes: s.array(s.lazy(() => schemaAttributeTypeSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        customAttributes: "CustomAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
