import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The user pool feature plan, or tier. This parameter determines the eligibility of the user pool
 * for features like managed login, access-token customization, and threat protection. Defaults to
 * ESSENTIALS.
 */
export const UserPoolTier = {
  Lite: "LITE",
  Essentials: "ESSENTIALS",
  Plus: "PLUS",
} as const;
export type UserPoolTier = (typeof UserPoolTier)[keyof typeof UserPoolTier] | (string & {});

export const userPoolTierSchema: EnumSchema<UserPoolTier> = s.enumOf<UserPoolTier>(UserPoolTier);
