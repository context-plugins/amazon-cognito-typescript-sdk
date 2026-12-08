import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If you specify Token or Rules as the Type, AmbiguousRoleResolution is required. Specifies the
 * action to be taken if either no rules match the claim value for the Rules type, or there is no
 * cognito:preferred_role claim and there are multiple cognito:roles matches for the Token type.
 */
export const AmbiguousRoleResolution = {
  AuthenticatedRole: "AuthenticatedRole",
  Deny: "Deny",
} as const;
export type AmbiguousRoleResolution =
  | (typeof AmbiguousRoleResolution)[keyof typeof AmbiguousRoleResolution]
  | (string & {});

export const ambiguousRoleResolutionSchema: EnumSchema<AmbiguousRoleResolution> =
  s.enumOf<AmbiguousRoleResolution>(AmbiguousRoleResolution);
