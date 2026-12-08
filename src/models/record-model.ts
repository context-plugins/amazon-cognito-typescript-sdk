import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordModel = {
  /** The key for the record. */
  key?: string;
  /** The value for the record. */
  value?: string;
  /** The server sync count for this record. */
  syncCount?: number;
  /** The date on which the record was last modified. */
  lastModifiedDate?: Date;
  /** The user/device that made the last change to this record. */
  lastModifiedBy?: string;
  /** The last modified date of the client device. */
  deviceLastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordModelSchema: Schema<RecordModel> = s.object<RecordModel>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    syncCount: s.optional(s.int()),
    lastModifiedDate: s.optional(s.dateTime()),
    lastModifiedBy: s.optional(s.string()),
    deviceLastModifiedDate: s.optional(s.dateTime()),
    _keysMap: {
      key: "Key",
      value: "Value",
      syncCount: "SyncCount",
      lastModifiedDate: "LastModifiedDate",
      lastModifiedBy: "LastModifiedBy",
      deviceLastModifiedDate: "DeviceLastModifiedDate",
    },
  },
  { additionalProperties: s.json() },
);
