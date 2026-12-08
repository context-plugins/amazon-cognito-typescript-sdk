import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConfiguredUserAuthFactor = {
  Password: "PASSWORD",
  EmailOtp: "EMAIL_OTP",
  SmsOtp: "SMS_OTP",
  WebAuthn: "WEB_AUTHN",
  SoftwareToken: "SOFTWARE_TOKEN",
} as const;
export type ConfiguredUserAuthFactor =
  | (typeof ConfiguredUserAuthFactor)[keyof typeof ConfiguredUserAuthFactor]
  | (string & {});

export const configuredUserAuthFactorSchema: EnumSchema<ConfiguredUserAuthFactor> =
  s.enumOf<ConfiguredUserAuthFactor>(ConfiguredUserAuthFactor);
