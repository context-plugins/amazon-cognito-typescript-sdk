import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logConfigurationTypeSchema, type LogConfigurationType } from "./log-configuration-type.js";

export type LogDeliveryConfigurationType = {
  /** The ID of the user pool where you configured logging. */
  userPoolId: string;
  /**
   * A logging destination of a user pool. User pools can have multiple logging destinations for
   * message-delivery and user-activity logs.
   */
  logConfigurations: LogConfigurationType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logDeliveryConfigurationTypeSchema: Schema<LogDeliveryConfigurationType> =
  s.object<LogDeliveryConfigurationType>(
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
