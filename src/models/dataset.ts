import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Dataset = {
  /**
   * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
   * Amazon Cognito. GUID generation is unique within a region.
   */
  identityId?: string;
  /**
   * A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-'
   * (dash), and '.' (dot).
   */
  datasetName?: string;
  /** Date on which the dataset was created. */
  creationDate?: Date;
  /** Date when the dataset was last modified. */
  lastModifiedDate?: Date;
  /** The device that made the last change to this dataset. */
  lastModifiedBy?: string;
  /** Total size in bytes of the records in this dataset. */
  dataStorage?: number;
  /** Number of records in this dataset. */
  numRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetSchema: Schema<Dataset> = s.object<Dataset>(
  {
    identityId: s.optional(s.string()),
    datasetName: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    lastModifiedBy: s.optional(s.string()),
    dataStorage: s.optional(s.int()),
    numRecords: s.optional(s.int()),
    _keysMap: {
      identityId: "IdentityId",
      datasetName: "DatasetName",
      creationDate: "CreationDate",
      lastModifiedDate: "LastModifiedDate",
      lastModifiedBy: "LastModifiedBy",
      dataStorage: "DataStorage",
      numRecords: "NumRecords",
    },
  },
  { additionalProperties: s.json() },
);
