import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeDataTypeSchema, type AttributeDataType } from "./attribute-data-type.js";
import {
  numberAttributeConstraintsTypeSchema,
  type NumberAttributeConstraintsType,
} from "./number-attribute-constraints-type.js";
import {
  stringAttributeConstraintsTypeSchema,
  type StringAttributeConstraintsType,
} from "./string-attribute-constraints-type.js";

export type SchemaAttributeType = {
  /**
   * The name of your user pool attribute. When you create or update a user pool, adding a schema
   * attribute creates a custom or developer-only attribute. When you add an attribute with a Name
   * value of MyAttribute, Amazon Cognito creates the custom attribute custom:MyAttribute. When
   * DeveloperOnlyAttribute is true, Amazon Cognito creates your attribute as dev:MyAttribute. In an
   * operation that describes a user pool, Amazon Cognito returns this value as value for standard
   * attributes, custom:value for custom attributes, and dev:value for developer-only attributes..
   */
  name?: string;
  /**
   * The data format of the values for your attribute. When you choose an AttributeDataType, Amazon
   * Cognito validates the input against the data type. A custom attribute value in your user's ID
   * token is always a string, for example "custom:isMember" : "true" or "custom:YearsAsMember" :
   * "12".
   */
  attributeDataType?: AttributeDataType;
  /**
   * You should use WriteAttributes in the user pool client to control how attributes can be mutated
   * for new use cases instead of using DeveloperOnlyAttribute. Specifies whether the attribute type
   * is developer only. This attribute can only be modified by an administrator. Users won't be able
   * to modify this attribute using their access token. For example, DeveloperOnlyAttribute can be
   * modified using AdminUpdateUserAttributes but can't be updated using UpdateUserAttributes.
   */
  developerOnlyAttribute?: boolean;
  /**
   * Specifies whether the value of the attribute can be changed. Any user pool attribute whose
   * value you map from an IdP attribute must be mutable, with a parameter value of true. Amazon
   * Cognito updates mapped attributes when users sign in to your application through an IdP. If an
   * attribute is immutable, Amazon Cognito throws an error when it attempts to update the
   * attribute. For more information, see Specifying Identity Provider Attribute Mappings for Your
   * User Pool.
   */
  mutable?: boolean;
  /**
   * Specifies whether a user pool attribute is required. If the attribute is required and the user
   * doesn't provide a value, registration or sign-in will fail.
   */
  required?: boolean;
  numberAttributeConstraints?: NumberAttributeConstraintsType;
  stringAttributeConstraints?: StringAttributeConstraintsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaAttributeTypeSchema: Schema<SchemaAttributeType> = s.object<SchemaAttributeType>(
  {
    name: s.optional(s.string()),
    attributeDataType: s.optional(s.lazy(() => attributeDataTypeSchema)),
    developerOnlyAttribute: s.optional(s.boolean()),
    mutable: s.optional(s.boolean()),
    required: s.optional(s.boolean()),
    numberAttributeConstraints: s.optional(s.lazy(() => numberAttributeConstraintsTypeSchema)),
    stringAttributeConstraints: s.optional(s.lazy(() => stringAttributeConstraintsTypeSchema)),
    _keysMap: {
      name: "Name",
      attributeDataType: "AttributeDataType",
      developerOnlyAttribute: "DeveloperOnlyAttribute",
      mutable: "Mutable",
      required: "Required",
      numberAttributeConstraints: "NumberAttributeConstraints",
      stringAttributeConstraints: "StringAttributeConstraints",
    },
  },
  { additionalProperties: s.json() },
);
