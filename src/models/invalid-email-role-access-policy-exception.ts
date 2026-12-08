import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidEmailRoleAccessPolicyException = {
  /**
   * The message returned when you have an unverified email address or the identity policy isn't set
   * on an email address that Amazon Cognito can access.
   */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidEmailRoleAccessPolicyExceptionSchema: Schema<InvalidEmailRoleAccessPolicyException> =
  s.object<InvalidEmailRoleAccessPolicyException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
