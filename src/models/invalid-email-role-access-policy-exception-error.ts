import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidEmailRoleAccessPolicyExceptionError = {
  /**
   * The message returned when you have an unverified email address or the identity policy isn't set
   * on an email address that Amazon Cognito can access.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidEmailRoleAccessPolicyExceptionErrorSchema: Schema<InvalidEmailRoleAccessPolicyExceptionError> =
  s.object<InvalidEmailRoleAccessPolicyExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
