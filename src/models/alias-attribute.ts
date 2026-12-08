import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AliasAttribute = {
  PhoneNumber: "phone_number",
  Email: "email",
  PreferredUsername: "preferred_username",
} as const;
export type AliasAttribute = (typeof AliasAttribute)[keyof typeof AliasAttribute] | (string & {});

export const aliasAttributeSchema: EnumSchema<AliasAttribute> = s.enumOf<AliasAttribute>(AliasAttribute);
