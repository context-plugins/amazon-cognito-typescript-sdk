import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceRememberedStatusSchema, type DeviceRememberedStatus } from "./device-remembered-status.js";

export type UpdateDeviceStatusRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /**
   * The device key of the device you want to update, for example
   * us-west-2_a1b2c3d4-5678-90ab-cdef-EXAMPLE11111.
   */
  deviceKey: string;
  /**
   * To enable device authentication with the specified device, set to remembered.To disable, set to
   * not_remembered.
   */
  deviceRememberedStatus?: DeviceRememberedStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDeviceStatusRequestSchema: Schema<UpdateDeviceStatusRequest> =
  s.object<UpdateDeviceStatusRequest>(
    {
      accessToken: s.string(),
      deviceKey: s.string(),
      deviceRememberedStatus: s.optional(s.lazy(() => deviceRememberedStatusSchema)),
      _keysMap: {
        accessToken: "AccessToken",
        deviceKey: "DeviceKey",
        deviceRememberedStatus: "DeviceRememberedStatus",
      },
    },
    { additionalProperties: s.json() },
  );
