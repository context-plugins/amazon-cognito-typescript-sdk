import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The user's status. Can be one of the following: UNCONFIRMED - User has been created but not
 * confirmed. CONFIRMED - User has been confirmed. UNKNOWN - User status isn't known. RESET_REQUIRED
 * - User is confirmed, but the user must request a code and reset their password before they can
 * sign in. FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in using a temporary
 * password, but on first sign-in, the user must change their password to a new value before doing
 * anything else. EXTERNAL_PROVIDER - The user signed in with a third-party identity provider.
 */
export const UserStatusAdminGetUserResponse = {
  Unconfirmed: "UNCONFIRMED",
  Confirmed: "CONFIRMED",
  Archived: "ARCHIVED",
  Compromised: "COMPROMISED",
  Unknown: "UNKNOWN",
  ResetRequired: "RESET_REQUIRED",
  ForceChangePassword: "FORCE_CHANGE_PASSWORD",
  ExternalProvider: "EXTERNAL_PROVIDER",
} as const;
export type UserStatusAdminGetUserResponse =
  | (typeof UserStatusAdminGetUserResponse)[keyof typeof UserStatusAdminGetUserResponse]
  | (string & {});

export const userStatusAdminGetUserResponseSchema: EnumSchema<UserStatusAdminGetUserResponse> =
  s.enumOf<UserStatusAdminGetUserResponse>(UserStatusAdminGetUserResponse);
