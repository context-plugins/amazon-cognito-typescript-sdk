import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventContextDataType = {
  /** The source IP address of your user's device. */
  ipAddress?: string;
  /** The user's device name. */
  deviceName?: string;
  /** The user's time zone. */
  timezone?: string;
  /** The user's city. */
  city?: string;
  /** The user's country. */
  country?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventContextDataTypeSchema: Schema<EventContextDataType> = s.object<EventContextDataType>(
  {
    ipAddress: s.optional(s.string()),
    deviceName: s.optional(s.string()),
    timezone: s.optional(s.string()),
    city: s.optional(s.string()),
    country: s.optional(s.string()),
    _keysMap: {
      ipAddress: "IpAddress",
      deviceName: "DeviceName",
      timezone: "Timezone",
      city: "City",
      country: "Country",
    },
  },
  { additionalProperties: s.json() },
);
