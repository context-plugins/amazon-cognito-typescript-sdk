import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchTypeSchema, type MatchType } from "./match-type.js";

export type MappingRule = {
  /** The claim name that must be present in the token, for example, "isAdmin" or "paid". */
  claim: string;
  /**
   * The match condition that specifies how closely the claim value in the IdP token must match
   * Value.
   */
  matchType: MatchType;
  /** A brief string that the claim must match, for example, "paid" or "yes". */
  value: string;
  /** The role ARN. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mappingRuleSchema: Schema<MappingRule> = s.object<MappingRule>(
  {
    claim: s.string(),
    matchType: matchTypeSchema,
    value: s.string(),
    roleArn: s.string(),
    _keysMap: {
      claim: "Claim",
      matchType: "MatchType",
      value: "Value",
      roleArn: "RoleARN",
    },
  },
  { additionalProperties: s.json() },
);
