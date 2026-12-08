import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the challenge that you are responding to. Possible challenges include the following:
 * All of the following challenges require USERNAME and, when the app client has a client secret,
 * SECRET_HASH in the parameters. Include a DEVICE_KEY for device authentication. WEB_AUTHN: Respond
 * to the challenge with the results of a successful authentication with a WebAuthn authenticator,
 * or passkey, as CREDENTIAL. Examples of WebAuthn authenticators include biometric devices and
 * security keys. PASSWORD: Respond with the user's password as PASSWORD. PASSWORD_SRP: Respond with
 * the initial SRP secret
 */
export const ChallengeNameAdminRespondToAuthChallengeRequest = {
  SmsMfa: "SMS_MFA",
  EmailOtp: "EMAIL_OTP",
  SoftwareTokenMfa: "SOFTWARE_TOKEN_MFA",
  SelectMfaType: "SELECT_MFA_TYPE",
  MfaSetup: "MFA_SETUP",
  PasswordVerifier: "PASSWORD_VERIFIER",
  CustomChallenge: "CUSTOM_CHALLENGE",
  SelectChallenge: "SELECT_CHALLENGE",
  DeviceSrpAuth: "DEVICE_SRP_AUTH",
  DevicePasswordVerifier: "DEVICE_PASSWORD_VERIFIER",
  AdminNoSrpAuth: "ADMIN_NO_SRP_AUTH",
  NewPasswordRequired: "NEW_PASSWORD_REQUIRED",
  SmsOtp: "SMS_OTP",
  Password: "PASSWORD",
  WebAuthn: "WEB_AUTHN",
  PasswordSrp: "PASSWORD_SRP",
} as const;
export type ChallengeNameAdminRespondToAuthChallengeRequest =
  | (typeof ChallengeNameAdminRespondToAuthChallengeRequest)[keyof typeof ChallengeNameAdminRespondToAuthChallengeRequest]
  | (string & {});

export const challengeNameAdminRespondToAuthChallengeRequestSchema: EnumSchema<ChallengeNameAdminRespondToAuthChallengeRequest> =
  s.enumOf<ChallengeNameAdminRespondToAuthChallengeRequest>(ChallengeNameAdminRespondToAuthChallengeRequest);
