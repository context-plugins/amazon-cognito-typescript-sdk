import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountTakeoverRiskConfigurationTypeSchema,
  type AccountTakeoverRiskConfigurationType,
} from "./account-takeover-risk-configuration-type.js";
import {
  compromisedCredentialsRiskConfigurationTypeSchema,
  type CompromisedCredentialsRiskConfigurationType,
} from "./compromised-credentials-risk-configuration-type.js";
import {
  riskExceptionConfigurationTypeSchema,
  type RiskExceptionConfigurationType,
} from "./risk-exception-configuration-type.js";

export type RiskConfigurationType = {
  /** The ID of the user pool that has the risk configuration applied. */
  userPoolId?: string;
  /**
   * The app client where this configuration is applied. When this parameter isn't present, the risk
   * configuration applies to all user pool app clients that don't have client-level settings.
   */
  clientId?: string;
  compromisedCredentialsRiskConfiguration?: CompromisedCredentialsRiskConfigurationType;
  accountTakeoverRiskConfiguration?: AccountTakeoverRiskConfigurationType;
  riskExceptionConfiguration?: RiskExceptionConfigurationType;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const riskConfigurationTypeSchema: Schema<RiskConfigurationType> = s.object<RiskConfigurationType>(
  {
    userPoolId: s.optional(s.string()),
    clientId: s.optional(s.string()),
    compromisedCredentialsRiskConfiguration: s.optional(
      s.lazy(() => compromisedCredentialsRiskConfigurationTypeSchema),
    ),
    accountTakeoverRiskConfiguration: s.optional(s.lazy(() => accountTakeoverRiskConfigurationTypeSchema)),
    riskExceptionConfiguration: s.optional(s.lazy(() => riskExceptionConfigurationTypeSchema)),
    lastModifiedDate: s.optional(s.dateTime()),
    _keysMap: {
      userPoolId: "UserPoolId",
      clientId: "ClientId",
      compromisedCredentialsRiskConfiguration: "CompromisedCredentialsRiskConfiguration",
      accountTakeoverRiskConfiguration: "AccountTakeoverRiskConfiguration",
      riskExceptionConfiguration: "RiskExceptionConfiguration",
      lastModifiedDate: "LastModifiedDate",
    },
  },
  { additionalProperties: s.json() },
);
