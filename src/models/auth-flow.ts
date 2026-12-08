import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authentication flow that you want to initiate. Each AuthFlow has linked AuthParameters that
 * you must submit. The following are some example flows. USER_AUTH The entry point for choice-based
 * authentication with passwords, one-time passwords, and WebAuthn authenticators. Request a
 * preferred authentication type or review available authentication types. From the offered
 * authentication types, select one in a challenge response and then authenticate with that method
 * in an additional challenge response. To activate this setting, your user pool must be in the
 * Essentials tier or higher. USER_SRP_AU
 */
export const AuthFlow = {
  UserSrpAuth: "USER_SRP_AUTH",
  RefreshTokenAuth: "REFRESH_TOKEN_AUTH",
  RefreshToken: "REFRESH_TOKEN",
  CustomAuth: "CUSTOM_AUTH",
  AdminNoSrpAuth: "ADMIN_NO_SRP_AUTH",
  UserPasswordAuth: "USER_PASSWORD_AUTH",
  AdminUserPasswordAuth: "ADMIN_USER_PASSWORD_AUTH",
  UserAuth: "USER_AUTH",
} as const;
export type AuthFlow = (typeof AuthFlow)[keyof typeof AuthFlow] | (string & {});

export const authFlowSchema: EnumSchema<AuthFlow> = s.enumOf<AuthFlow>(AuthFlow);
