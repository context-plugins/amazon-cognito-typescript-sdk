import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When required, users can only register and sign in users with passkeys that are capable of user
 * verification. When preferred, your user pool doesn't require the use of authenticators with user
 * verification but encourages it.
 */
export const UserVerification = {
  Required: "required",
  Preferred: "preferred",
} as const;
export type UserVerification = (typeof UserVerification)[keyof typeof UserVerification] | (string & {});

export const userVerificationSchema: EnumSchema<UserVerification> =
  s.enumOf<UserVerification>(UserVerification);
