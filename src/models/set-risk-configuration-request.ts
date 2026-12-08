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

export type SetRiskConfigurationRequest = {
  /**
   * The ID of the user pool where you want to set a risk configuration. If you include UserPoolId
   * in your request, don't include ClientId. When the client ID is null, the same risk
   * configuration is applied to all the clients in the userPool. When you include both ClientId and
   * UserPoolId, Amazon Cognito maps the configuration to the app client only.
   */
  userPoolId: string;
  /**
   * The ID of the app client where you want to set a risk configuration. If ClientId is null, then
   * the risk configuration is mapped to UserPoolId. When the client ID is null, the same risk
   * configuration is applied to all the clients in the userPool. When you include a ClientId
   * parameter, Amazon Cognito maps the configuration to the app client. When you include both
   * ClientId and UserPoolId, Amazon Cognito maps the configuration to the app client only.
   */
  clientId?: string;
  compromisedCredentialsRiskConfiguration?: CompromisedCredentialsRiskConfigurationType;
  accountTakeoverRiskConfiguration?: AccountTakeoverRiskConfigurationType;
  riskExceptionConfiguration?: RiskExceptionConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setRiskConfigurationRequestSchema: Schema<SetRiskConfigurationRequest> =
  s.object<SetRiskConfigurationRequest>(
    {
      userPoolId: s.string(),
      clientId: s.optional(s.string()),
      compromisedCredentialsRiskConfiguration: s.optional(
        s.lazy(() => compromisedCredentialsRiskConfigurationTypeSchema),
      ),
      accountTakeoverRiskConfiguration: s.optional(s.lazy(() => accountTakeoverRiskConfigurationTypeSchema)),
      riskExceptionConfiguration: s.optional(s.lazy(() => riskExceptionConfigurationTypeSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        compromisedCredentialsRiskConfiguration: "CompromisedCredentialsRiskConfiguration",
        accountTakeoverRiskConfiguration: "AccountTakeoverRiskConfiguration",
        riskExceptionConfiguration: "RiskExceptionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
