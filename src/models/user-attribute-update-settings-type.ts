import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesRequireVerificationBeforeUpdateSchema,
  type AttributesRequireVerificationBeforeUpdate,
} from "./attributes-require-verification-before-update.js";

export type UserAttributeUpdateSettingsType = {
  /**
   * Requires that your user verifies their email address, phone number, or both before Amazon
   * Cognito updates the value of that attribute. When you update a user attribute that has this
   * option activated, Amazon Cognito sends a verification message to the new phone number or email
   * address. Amazon Cognito doesn’t change the value of the attribute until your user responds to
   * the verification message and confirms the new value. When
   * AttributesRequireVerificationBeforeUpdate is false, your user pool doesn't require that your
   * users verify attribute changes before Amazon Cognito updates them. In a user p
   */
  attributesRequireVerificationBeforeUpdate?: AttributesRequireVerificationBeforeUpdate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userAttributeUpdateSettingsTypeSchema: Schema<UserAttributeUpdateSettingsType> =
  s.object<UserAttributeUpdateSettingsType>(
    {
      attributesRequireVerificationBeforeUpdate: s.optional(
        s.array(s.lazy(() => attributesRequireVerificationBeforeUpdateSchema)),
      ),
      _keysMap: {
        attributesRequireVerificationBeforeUpdate: "AttributesRequireVerificationBeforeUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
