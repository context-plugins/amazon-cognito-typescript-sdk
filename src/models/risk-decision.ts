import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action taken by adaptive authentication. If NoRisk, your user pool took no action. If
 * AccountTakeover, your user pool applied the adaptive authentication automated response that you
 * configured. If Block, your user pool prevented the attempt.
 */
export const RiskDecision = {
  NoRisk: "NoRisk",
  AccountTakeover: "AccountTakeover",
  Block: "Block",
} as const;
export type RiskDecision = (typeof RiskDecision)[keyof typeof RiskDecision] | (string & {});

export const riskDecisionSchema: EnumSchema<RiskDecision> = s.enumOf<RiskDecision>(RiskDecision);
