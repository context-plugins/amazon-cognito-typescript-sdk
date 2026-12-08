import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RiskExceptionConfigurationType = {
  /**
   * An always-block IP address list. Overrides the risk decision and always blocks authentication
   * requests. This parameter is displayed and set in CIDR notation.
   */
  blockedIpRangeList?: string[];
  /**
   * An always-allow IP address list. Risk detection isn't performed on the IP addresses in this
   * range list. This parameter is displayed and set in CIDR notation.
   */
  skippedIpRangeList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const riskExceptionConfigurationTypeSchema: Schema<RiskExceptionConfigurationType> =
  s.object<RiskExceptionConfigurationType>(
    {
      blockedIpRangeList: s.optional(s.array(s.string())),
      skippedIpRangeList: s.optional(s.array(s.string())),
      _keysMap: {
        blockedIpRangeList: "BlockedIPRangeList",
        skippedIpRangeList: "SkippedIPRangeList",
      },
    },
    { additionalProperties: s.json() },
  );
