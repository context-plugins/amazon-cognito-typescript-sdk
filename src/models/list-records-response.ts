import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type ListRecordsResponse = {
  /** A list of all records. */
  records?: RecordModel[];
  /** A pagination token for obtaining the next page of results. */
  nextToken?: string;
  /** Total number of records. */
  count?: number;
  /** Server sync count for this dataset. */
  datasetSyncCount?: number;
  /** The user/device that made the last change to this record. */
  lastModifiedBy?: string;
  /** Names of merged datasets. */
  mergedDatasetNames?: string[];
  /** Indicates whether the dataset exists. */
  datasetExists?: boolean;
  /** A boolean value specifying whether to delete the dataset locally. */
  datasetDeletedAfterRequestedSyncCount?: boolean;
  /** A token containing a session ID, identity ID, and expiration. */
  syncSessionToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecordsResponseSchema: Schema<ListRecordsResponse> = s.object<ListRecordsResponse>(
  {
    records: s.optional(s.array(s.lazy(() => recordModelSchema))),
    nextToken: s.optional(s.string()),
    count: s.optional(s.int()),
    datasetSyncCount: s.optional(s.int()),
    lastModifiedBy: s.optional(s.string()),
    mergedDatasetNames: s.optional(s.array(s.string())),
    datasetExists: s.optional(s.boolean()),
    datasetDeletedAfterRequestedSyncCount: s.optional(s.boolean()),
    syncSessionToken: s.optional(s.string()),
    _keysMap: {
      records: "Records",
      nextToken: "NextToken",
      count: "Count",
      datasetSyncCount: "DatasetSyncCount",
      lastModifiedBy: "LastModifiedBy",
      mergedDatasetNames: "MergedDatasetNames",
      datasetExists: "DatasetExists",
      datasetDeletedAfterRequestedSyncCount: "DatasetDeletedAfterRequestedSyncCount",
      syncSessionToken: "SyncSessionToken",
    },
  },
  { additionalProperties: s.json() },
);
