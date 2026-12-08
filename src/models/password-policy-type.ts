import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PasswordPolicyType = {
  /**
   * The minimum length of the password in the policy that you have set. This value can't be less
   * than 6.
   */
  minimumLength?: number;
  /**
   * The requirement in a password policy that users must include at least one uppercase letter in
   * their password.
   */
  requireUppercase?: boolean;
  /**
   * The requirement in a password policy that users must include at least one lowercase letter in
   * their password.
   */
  requireLowercase?: boolean;
  /**
   * The requirement in a password policy that users must include at least one number in their
   * password.
   */
  requireNumbers?: boolean;
  /**
   * The requirement in a password policy that users must include at least one symbol in their
   * password.
   */
  requireSymbols?: boolean;
  /**
   * The number of previous passwords that you want Amazon Cognito to restrict each user from
   * reusing. Users can't set a password that matches any of n previous passwords, where n is the
   * value of PasswordHistorySize.
   */
  passwordHistorySize?: number;
  /**
   * The number of days a temporary password is valid in the password policy. If the user doesn't
   * sign in during this time, an administrator must reset their password. Defaults to 7. If you
   * submit a value of 0, Amazon Cognito treats it as a null value and sets
   * TemporaryPasswordValidityDays to its default value. When you set TemporaryPasswordValidityDays
   * for a user pool, you can no longer set a value for the legacy UnusedAccountValidityDays
   * parameter in that user pool.
   */
  temporaryPasswordValidityDays?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const passwordPolicyTypeSchema: Schema<PasswordPolicyType> = s.object<PasswordPolicyType>(
  {
    minimumLength: s.optional(s.int()),
    requireUppercase: s.optional(s.boolean()),
    requireLowercase: s.optional(s.boolean()),
    requireNumbers: s.optional(s.boolean()),
    requireSymbols: s.optional(s.boolean()),
    passwordHistorySize: s.optional(s.int()),
    temporaryPasswordValidityDays: s.optional(s.int()),
    _keysMap: {
      minimumLength: "MinimumLength",
      requireUppercase: "RequireUppercase",
      requireLowercase: "RequireLowercase",
      requireNumbers: "RequireNumbers",
      requireSymbols: "RequireSymbols",
      passwordHistorySize: "PasswordHistorySize",
      temporaryPasswordValidityDays: "TemporaryPasswordValidityDays",
    },
  },
  { additionalProperties: s.json() },
);
