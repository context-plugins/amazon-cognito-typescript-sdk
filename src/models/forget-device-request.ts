import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ForgetDeviceRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken?: string;
  /** The unique identifier, or device key, of the device that the user wants to forget. */
  deviceKey: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forgetDeviceRequestSchema: Schema<ForgetDeviceRequest> = s.object<ForgetDeviceRequest>(
  {
    accessToken: s.optional(s.string()),
    deviceKey: s.string(),
    _keysMap: {
      accessToken: "AccessToken",
      deviceKey: "DeviceKey",
    },
  },
  { additionalProperties: s.json() },
);
