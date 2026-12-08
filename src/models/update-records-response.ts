import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type UpdateRecordsResponse = {
  /** A list of records that have been updated. */
  records?: RecordModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRecordsResponseSchema: Schema<UpdateRecordsResponse> = s.object<UpdateRecordsResponse>(
  {
    records: s.optional(s.array(s.lazy(() => recordModelSchema))),
    _keysMap: {
      records: "Records",
    },
  },
  { additionalProperties: s.json() },
);
