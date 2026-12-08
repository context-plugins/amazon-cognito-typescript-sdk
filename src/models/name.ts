import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The recovery method that this object sets a recovery option for. */
export const Name = {
  VerifiedEmail: "verified_email",
  VerifiedPhoneNumber: "verified_phone_number",
  AdminOnly: "admin_only",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
