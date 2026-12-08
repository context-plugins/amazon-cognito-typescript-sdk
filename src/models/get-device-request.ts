import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDeviceRequest = {
  /** The key of the device that you want to get information about. */
  deviceKey: string;
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeviceRequestSchema: Schema<GetDeviceRequest> = s.object<GetDeviceRequest>(
  {
    deviceKey: s.string(),
    accessToken: s.optional(s.string()),
    _keysMap: {
      deviceKey: "DeviceKey",
      accessToken: "AccessToken",
    },
  },
  { additionalProperties: s.json() },
);
