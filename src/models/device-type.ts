import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeTypeSchema, type AttributeType } from "./attribute-type.js";

export type DeviceType = {
  /** The device key, for example us-west-2_EXAMPLE-a1b2c3d4-5678-90ab-cdef-EXAMPLE22222. */
  deviceKey?: string;
  /** Metadata about a user's device, like name and last-access source IP. */
  deviceAttributes?: AttributeType[];
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  deviceCreateDate?: Date;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  deviceLastModifiedDate?: Date;
  /** The date when the user last signed in with the device. */
  deviceLastAuthenticatedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceTypeSchema: Schema<DeviceType> = s.object<DeviceType>(
  {
    deviceKey: s.optional(s.string()),
    deviceAttributes: s.optional(s.array(s.lazy(() => attributeTypeSchema))),
    deviceCreateDate: s.optional(s.dateTime()),
    deviceLastModifiedDate: s.optional(s.dateTime()),
    deviceLastAuthenticatedDate: s.optional(s.dateTime()),
    _keysMap: {
      deviceKey: "DeviceKey",
      deviceAttributes: "DeviceAttributes",
      deviceCreateDate: "DeviceCreateDate",
      deviceLastModifiedDate: "DeviceLastModifiedDate",
      deviceLastAuthenticatedDate: "DeviceLastAuthenticatedDate",
    },
  },
  { additionalProperties: s.json() },
);
