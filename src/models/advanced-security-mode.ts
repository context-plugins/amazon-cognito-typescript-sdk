import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operating mode of threat protection for standard authentication types in your user pool,
 * including username-password and secure remote password (SRP) authentication.
 */
export const AdvancedSecurityMode = {
  Off: "OFF",
  Audit: "AUDIT",
  Enforced: "ENFORCED",
} as const;
export type AdvancedSecurityMode =
  | (typeof AdvancedSecurityMode)[keyof typeof AdvancedSecurityMode]
  | (string & {});

export const advancedSecurityModeSchema: EnumSchema<AdvancedSecurityMode> =
  s.enumOf<AdvancedSecurityMode>(AdvancedSecurityMode);
