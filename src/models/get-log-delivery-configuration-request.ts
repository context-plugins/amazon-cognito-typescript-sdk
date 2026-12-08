import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLogDeliveryConfigurationRequest = {
  /** The ID of the user pool that has the logging configuration that you want to view. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogDeliveryConfigurationRequestSchema: Schema<GetLogDeliveryConfigurationRequest> =
  s.object<GetLogDeliveryConfigurationRequest>(
    {
      userPoolId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
