import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NewDeviceMetadataType = {
  /**
   * The device key, an identifier used in generating the DEVICE_PASSWORD_VERIFIER for device SRP
   * authentication.
   */
  deviceKey?: string;
  /**
   * The device group key, an identifier used in generating the DEVICE_PASSWORD_VERIFIER for device
   * SRP authentication.
   */
  deviceGroupKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newDeviceMetadataTypeSchema: Schema<NewDeviceMetadataType> = s.object<NewDeviceMetadataType>(
  {
    deviceKey: s.optional(s.string()),
    deviceGroupKey: s.optional(s.string()),
    _keysMap: {
      deviceKey: "DeviceKey",
      deviceGroupKey: "DeviceGroupKey",
    },
  },
  { additionalProperties: s.json() },
);
