import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets multi-factor authentication (MFA) to be on, off, or optional. When ON, all users must set up
 * MFA before they can sign in. When OPTIONAL, your application must make a client-side
 * determination of whether a user wants to register an MFA device. For user pools with adaptive
 * authentication with threat protection, choose OPTIONAL. When MfaConfiguration is OPTIONAL,
 * managed login doesn't automatically prompt users to set up MFA. Amazon Cognito generates MFA
 * prompts in API responses and in managed login for users who have chosen and configured a
 * preferred MFA factor. The CreateUserPool operation
 */
export const MfaConfiguration = {
  Off: "OFF",
  On: "ON",
  Optional: "OPTIONAL",
} as const;
export type MfaConfiguration = (typeof MfaConfiguration)[keyof typeof MfaConfiguration] | (string & {});

export const mfaConfigurationSchema: EnumSchema<MfaConfiguration> =
  s.enumOf<MfaConfiguration>(MfaConfiguration);
