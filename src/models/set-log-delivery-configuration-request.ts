import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logConfigurationTypeSchema, type LogConfigurationType } from "./log-configuration-type.js";

export type SetLogDeliveryConfigurationRequest = {
  /** The ID of the user pool where you want to configure logging. */
  userPoolId: string;
  /** A collection of the logging configurations for a user pool. */
  logConfigurations: LogConfigurationType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setLogDeliveryConfigurationRequestSchema: Schema<SetLogDeliveryConfigurationRequest> =
  s.object<SetLogDeliveryConfigurationRequest>(
    {
      userPoolId: s.string(),
      logConfigurations: s.array(s.lazy(() => logConfigurationTypeSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        logConfigurations: "LogConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
