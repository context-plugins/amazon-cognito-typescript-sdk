import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminGetDeviceRequest = {
  /** The key of the device that you want to delete. */
  deviceKey: string;
  /** The ID of the user pool where the device owner is a user. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminGetDeviceRequestSchema: Schema<AdminGetDeviceRequest> = s.object<AdminGetDeviceRequest>(
  {
    deviceKey: s.string(),
    userPoolId: s.string(),
    username: s.string(),
    _keysMap: {
      deviceKey: "DeviceKey",
      userPoolId: "UserPoolId",
      username: "Username",
    },
  },
  { additionalProperties: s.json() },
);
