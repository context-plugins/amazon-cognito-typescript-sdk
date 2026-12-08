import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AllowedFirstAuthFactor = {
  Password: "PASSWORD",
  EmailOtp: "EMAIL_OTP",
  SmsOtp: "SMS_OTP",
  WebAuthn: "WEB_AUTHN",
  SoftwareToken: "SOFTWARE_TOKEN",
} as const;
export type AllowedFirstAuthFactor =
  | (typeof AllowedFirstAuthFactor)[keyof typeof AllowedFirstAuthFactor]
  | (string & {});

export const allowedFirstAuthFactorSchema: EnumSchema<AllowedFirstAuthFactor> =
  s.enumOf<AllowedFirstAuthFactor>(AllowedFirstAuthFactor);
