import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceRememberedStatusSchema, type DeviceRememberedStatus } from "./device-remembered-status.js";

export type AdminUpdateDeviceStatusRequest = {
  /** The ID of the user pool where you want to change a user's device status. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /** The unique identifier, or device key, of the device that you want to update the status for. */
  deviceKey: string;
  /**
   * To enable device authentication with the specified device, set to remembered.To disable, set to
   * not_remembered.
   */
  deviceRememberedStatus?: DeviceRememberedStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminUpdateDeviceStatusRequestSchema: Schema<AdminUpdateDeviceStatusRequest> =
  s.object<AdminUpdateDeviceStatusRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      deviceKey: s.string(),
      deviceRememberedStatus: s.optional(s.lazy(() => deviceRememberedStatusSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        deviceKey: "DeviceKey",
        deviceRememberedStatus: "DeviceRememberedStatus",
      },
    },
    { additionalProperties: s.json() },
  );
