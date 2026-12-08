import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logDeliveryConfigurationTypeSchema,
  type LogDeliveryConfigurationType,
} from "./log-delivery-configuration-type.js";

export type GetLogDeliveryConfigurationResponse = {
  logDeliveryConfiguration?: LogDeliveryConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogDeliveryConfigurationResponseSchema: Schema<GetLogDeliveryConfigurationResponse> =
  s.object<GetLogDeliveryConfigurationResponse>(
    {
      logDeliveryConfiguration: s.optional(s.lazy(() => logDeliveryConfigurationTypeSchema)),
      _keysMap: {
        logDeliveryConfiguration: "LogDeliveryConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
