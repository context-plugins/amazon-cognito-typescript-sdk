import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mappingRuleSchema, type MappingRule } from "./mapping-rule.js";

export type RulesConfigurationType = {
  /**
   * An array of rules. You can specify up to 25 rules per identity provider. Rules are evaluated in
   * order. The first one to match specifies the role.
   */
  rules: MappingRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesConfigurationTypeSchema: Schema<RulesConfigurationType> = s.object<RulesConfigurationType>(
  {
    rules: s.array(s.lazy(() => mappingRuleSchema)),
    _keysMap: {
      rules: "Rules",
    },
  },
  { additionalProperties: s.json() },
);
