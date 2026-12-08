import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeRiskConfigurationRequest = {
  /**
   * The ID of the user pool with the risk configuration that you want to inspect. You can apply
   * default risk configuration at the user pool level and further customize it from user pool
   * defaults at the app-client level. Specify ClientId to inspect client-level configuration, or
   * UserPoolId to inspect pool-level configuration.
   */
  userPoolId: string;
  /**
   * The ID of the app client with the risk configuration that you want to inspect. You can apply
   * default risk configuration at the user pool level and further customize it from user pool
   * defaults at the app-client level. Specify ClientId to inspect client-level configuration, or
   * UserPoolId to inspect pool-level configuration.
   */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRiskConfigurationRequestSchema: Schema<DescribeRiskConfigurationRequest> =
  s.object<DescribeRiskConfigurationRequest>(
    {
      userPoolId: s.string(),
      clientId: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
      },
    },
    { additionalProperties: s.json() },
  );
