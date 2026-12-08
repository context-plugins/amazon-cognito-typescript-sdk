import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskDecisionSchema, type RiskDecision } from "./risk-decision.js";
import { riskLevelSchema, type RiskLevel } from "./risk-level.js";

export type EventRiskType = {
  /**
   * The action taken by adaptive authentication. If NoRisk, your user pool took no action. If
   * AccountTakeover, your user pool applied the adaptive authentication automated response that you
   * configured. If Block, your user pool prevented the attempt.
   */
  riskDecision?: RiskDecision;
  /** The risk level that adaptive authentication assessed for the authentication event. */
  riskLevel?: RiskLevel;
  /** Indicates whether compromised credentials were detected during an authentication event. */
  compromisedCredentialsDetected?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventRiskTypeSchema: Schema<EventRiskType> = s.object<EventRiskType>(
  {
    riskDecision: s.optional(s.lazy(() => riskDecisionSchema)),
    riskLevel: s.optional(s.lazy(() => riskLevelSchema)),
    compromisedCredentialsDetected: s.optional(s.boolean()),
    _keysMap: {
      riskDecision: "RiskDecision",
      riskLevel: "RiskLevel",
      compromisedCredentialsDetected: "CompromisedCredentialsDetected",
    },
  },
  { additionalProperties: s.json() },
);
