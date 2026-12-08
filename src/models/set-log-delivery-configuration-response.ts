import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logDeliveryConfigurationTypeSchema,
  type LogDeliveryConfigurationType,
} from "./log-delivery-configuration-type.js";

export type SetLogDeliveryConfigurationResponse = {
  logDeliveryConfiguration?: LogDeliveryConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setLogDeliveryConfigurationResponseSchema: Schema<SetLogDeliveryConfigurationResponse> =
  s.object<SetLogDeliveryConfigurationResponse>(
    {
      logDeliveryConfiguration: s.optional(s.lazy(() => logDeliveryConfigurationTypeSchema)),
      _keysMap: {
        logDeliveryConfiguration: "LogDeliveryConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
