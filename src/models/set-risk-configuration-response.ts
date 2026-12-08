import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { riskConfigurationTypeSchema, type RiskConfigurationType } from "./risk-configuration-type.js";

export type SetRiskConfigurationResponse = {
  riskConfiguration: RiskConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setRiskConfigurationResponseSchema: Schema<SetRiskConfigurationResponse> =
  s.object<SetRiskConfigurationResponse>(
    {
      riskConfiguration: riskConfigurationTypeSchema,
      _keysMap: {
        riskConfiguration: "RiskConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
