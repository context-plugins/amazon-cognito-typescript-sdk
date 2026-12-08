import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The match condition that specifies how closely the claim value in the IdP token must match Value.
 */
export const MatchType = {
  Equals: "Equals",
  Contains: "Contains",
  StartsWith: "StartsWith",
  NotEqual: "NotEqual",
} as const;
export type MatchType = (typeof MatchType)[keyof typeof MatchType] | (string & {});

export const matchTypeSchema: EnumSchema<MatchType> = s.enumOf<MatchType>(MatchType);
