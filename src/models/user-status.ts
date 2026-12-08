import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The user status. This can be one of the following: UNCONFIRMED: User has been created but not
 * confirmed. CONFIRMED: User has been confirmed. EXTERNAL_PROVIDER: User signed in with a
 * third-party IdP. RESET_REQUIRED: User is confirmed, but the user must request a code and reset
 * their password before they can sign in. FORCE_CHANGE_PASSWORD: The user is confirmed and the user
 * can sign in using a temporary password, but on first sign-in, the user must change their password
 * to a new value before doing anything else. The statuses ARCHIVED, UNKNOWN, and COMPROMISED are no
 * longer used.
 */
export const UserStatus = {
  Unconfirmed: "UNCONFIRMED",
  Confirmed: "CONFIRMED",
  Archived: "ARCHIVED",
  Compromised: "COMPROMISED",
  Unknown: "UNKNOWN",
  ResetRequired: "RESET_REQUIRED",
  ForceChangePassword: "FORCE_CHANGE_PASSWORD",
  ExternalProvider: "EXTERNAL_PROVIDER",
} as const;
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus] | (string & {});

export const userStatusSchema: EnumSchema<UserStatus> = s.enumOf<UserStatus>(UserStatus);
