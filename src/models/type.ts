import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The role mapping type. Token will use cognito:roles and cognito:preferred_role claims from the
 * Cognito identity provider token to map groups to roles. Rules will attempt to match claims from
 * the token to map to a role.
 */
export const Type = {
  Token: "Token",
  Rules: "Rules",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
