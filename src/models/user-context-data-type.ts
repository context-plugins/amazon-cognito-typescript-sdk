import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserContextDataType = {
  /** The source IP address of your user's device. */
  ipAddress?: string;
  /**
   * Encoded device-fingerprint details that your app collected with the Amazon Cognito context data
   * collection library. For more information, see Adding user device and session data to API
   * requests.
   */
  encodedData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userContextDataTypeSchema: Schema<UserContextDataType> = s.object<UserContextDataType>(
  {
    ipAddress: s.optional(s.string()),
    encodedData: s.optional(s.string()),
    _keysMap: {
      ipAddress: "IpAddress",
      encodedData: "EncodedData",
    },
  },
  { additionalProperties: s.json() },
);
