import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UsernameAttribute = {
  PhoneNumber: "phone_number",
  Email: "email",
} as const;
export type UsernameAttribute = (typeof UsernameAttribute)[keyof typeof UsernameAttribute] | (string & {});

export const usernameAttributeSchema: EnumSchema<UsernameAttribute> =
  s.enumOf<UsernameAttribute>(UsernameAttribute);
