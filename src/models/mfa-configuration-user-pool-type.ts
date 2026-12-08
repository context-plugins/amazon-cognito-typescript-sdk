import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Can be one of the following values: OFF - MFA tokens aren't required and can't be specified
 * during user registration. ON - MFA tokens are required for all user registrations. You can only
 * specify required when you're initially creating a user pool. OPTIONAL - Users have the option
 * when registering to create an MFA token.
 */
export const MfaConfigurationUserPoolType = {
  Off: "OFF",
  On: "ON",
  Optional: "OPTIONAL",
} as const;
export type MfaConfigurationUserPoolType =
  | (typeof MfaConfigurationUserPoolType)[keyof typeof MfaConfigurationUserPoolType]
  | (string & {});

export const mfaConfigurationUserPoolTypeSchema: EnumSchema<MfaConfigurationUserPoolType> =
  s.enumOf<MfaConfigurationUserPoolType>(MfaConfigurationUserPoolType);
