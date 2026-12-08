import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operating mode of threat protection in custom authentication with Custom authentication
 * challenge Lambda triggers.
 */
export const CustomAuthMode = {
  Audit: "AUDIT",
  Enforced: "ENFORCED",
} as const;
export type CustomAuthMode = (typeof CustomAuthMode)[keyof typeof CustomAuthMode] | (string & {});

export const customAuthModeSchema: EnumSchema<CustomAuthMode> = s.enumOf<CustomAuthMode>(CustomAuthMode);
