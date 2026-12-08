import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AttributesRequireVerificationBeforeUpdate = {
  PhoneNumber: "phone_number",
  Email: "email",
} as const;
export type AttributesRequireVerificationBeforeUpdate =
  | (typeof AttributesRequireVerificationBeforeUpdate)[keyof typeof AttributesRequireVerificationBeforeUpdate]
  | (string & {});

export const attributesRequireVerificationBeforeUpdateSchema: EnumSchema<AttributesRequireVerificationBeforeUpdate> =
  s.enumOf<AttributesRequireVerificationBeforeUpdate>(AttributesRequireVerificationBeforeUpdate);
