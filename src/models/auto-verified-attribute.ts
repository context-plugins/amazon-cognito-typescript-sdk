import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AutoVerifiedAttribute = {
  PhoneNumber: "phone_number",
  Email: "email",
} as const;
export type AutoVerifiedAttribute =
  | (typeof AutoVerifiedAttribute)[keyof typeof AutoVerifiedAttribute]
  | (string & {});

export const autoVerifiedAttributeSchema: EnumSchema<AutoVerifiedAttribute> =
  s.enumOf<AutoVerifiedAttribute>(AutoVerifiedAttribute);
