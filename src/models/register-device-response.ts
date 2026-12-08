import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterDeviceResponse = {
  /** The unique ID generated for this device by Cognito. */
  deviceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerDeviceResponseSchema: Schema<RegisterDeviceResponse> = s.object<RegisterDeviceResponse>(
  {
    deviceId: s.optional(s.string()),
    _keysMap: {
      deviceId: "DeviceId",
    },
  },
  { additionalProperties: s.json() },
);
