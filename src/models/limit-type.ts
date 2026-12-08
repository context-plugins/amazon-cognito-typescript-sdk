import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitDefinitionTypeSchema, type LimitDefinitionType } from "./limit-definition-type.js";

export type LimitType = {
  limitDefinition: LimitDefinitionType;
  /**
   * The provisioned limit value, in requests per second (RPS). This is the rate that Amazon Cognito
   * currently enforces for your account.
   */
  provisionedLimitValue: number;
  /**
   * The default (free) limit value, in requests per second (RPS). This is the rate included at no
   * additional cost.
   */
  freeLimitValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const limitTypeSchema: Schema<LimitType> = s.object<LimitType>(
  {
    limitDefinition: limitDefinitionTypeSchema,
    provisionedLimitValue: s.int(),
    freeLimitValue: s.int(),
    _keysMap: {
      limitDefinition: "LimitDefinition",
      provisionedLimitValue: "ProvisionedLimitValue",
      freeLimitValue: "FreeLimitValue",
    },
  },
  { additionalProperties: s.json() },
);
