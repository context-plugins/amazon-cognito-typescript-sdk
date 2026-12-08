import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deviceTypeSchema, type DeviceType } from "./device-type.js";

export type GetDeviceResponse = {
  device: DeviceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeviceResponseSchema: Schema<GetDeviceResponse> = s.object<GetDeviceResponse>(
  {
    device: deviceTypeSchema,
    _keysMap: {
      device: "Device",
    },
  },
  { additionalProperties: s.json() },
);
