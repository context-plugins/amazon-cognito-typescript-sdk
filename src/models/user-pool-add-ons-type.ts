import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  advancedSecurityAdditionalFlowsTypeSchema,
  type AdvancedSecurityAdditionalFlowsType,
} from "./advanced-security-additional-flows-type.js";
import { advancedSecurityModeSchema, type AdvancedSecurityMode } from "./advanced-security-mode.js";

export type UserPoolAddOnsType = {
  /**
   * The operating mode of threat protection for standard authentication types in your user pool,
   * including username-password and secure remote password (SRP) authentication.
   */
  advancedSecurityMode: AdvancedSecurityMode;
  advancedSecurityAdditionalFlows?: AdvancedSecurityAdditionalFlowsType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPoolAddOnsTypeSchema: Schema<UserPoolAddOnsType> = s.object<UserPoolAddOnsType>(
  {
    advancedSecurityMode: advancedSecurityModeSchema,
    advancedSecurityAdditionalFlows: s.optional(s.lazy(() => advancedSecurityAdditionalFlowsTypeSchema)),
    _keysMap: {
      advancedSecurityMode: "AdvancedSecurityMode",
      advancedSecurityAdditionalFlows: "AdvancedSecurityAdditionalFlows",
    },
  },
  { additionalProperties: s.json() },
);
