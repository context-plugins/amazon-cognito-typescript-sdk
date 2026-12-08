import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { opSchema, type Op } from "./op.js";

export type RecordPatch = {
  /** An operation, either replace or remove. */
  op: Op;
  /** The key associated with the record patch. */
  key: string;
  /** The value associated with the record patch. */
  value?: string;
  /** Last known server sync count for this record. Set to 0 if unknown. */
  syncCount: number;
  /** The last modified date of the client device. */
  deviceLastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordPatchSchema: Schema<RecordPatch> = s.object<RecordPatch>(
  {
    op: opSchema,
    key: s.string(),
    value: s.optional(s.string()),
    syncCount: s.int(),
    deviceLastModifiedDate: s.optional(s.dateTime()),
    _keysMap: {
      op: "Op",
      key: "Key",
      value: "Value",
      syncCount: "SyncCount",
      deviceLastModifiedDate: "DeviceLastModifiedDate",
    },
  },
  { additionalProperties: s.json() },
);
