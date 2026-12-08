import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceTypeSchema, type DeviceType } from "./device-type.js";

export type AdminGetDeviceResponse = {
  device: DeviceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminGetDeviceResponseSchema: Schema<AdminGetDeviceResponse> = s.object<AdminGetDeviceResponse>(
  {
    device: deviceTypeSchema,
    _keysMap: {
      device: "Device",
    },
  },
  { additionalProperties: s.json() },
);
