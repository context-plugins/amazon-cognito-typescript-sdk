import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To enable device authentication with the specified device, set to remembered.To disable, set to
 * not_remembered.
 */
export const DeviceRememberedStatus = {
  Remembered: "remembered",
  NotRemembered: "not_remembered",
} as const;
export type DeviceRememberedStatus =
  | (typeof DeviceRememberedStatus)[keyof typeof DeviceRememberedStatus]
  | (string & {});

export const deviceRememberedStatusSchema: EnumSchema<DeviceRememberedStatus> =
  s.enumOf<DeviceRememberedStatus>(DeviceRememberedStatus);
