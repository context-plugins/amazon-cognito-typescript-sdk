import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentityUsage = {
  /**
   * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
   * Amazon Cognito. GUID generation is unique within a region.
   */
  identityId?: string;
  /**
   * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
   * Amazon Cognito. GUID generation is unique within a region.
   */
  identityPoolId?: string;
  /** Date on which the identity was last modified. */
  lastModifiedDate?: Date;
  /** Number of datasets for the identity. */
  datasetCount?: number;
  /** Total data storage for this identity. */
  dataStorage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityUsageSchema: Schema<IdentityUsage> = s.object<IdentityUsage>(
  {
    identityId: s.optional(s.string()),
    identityPoolId: s.optional(s.string()),
    lastModifiedDate: s.optional(s.dateTime()),
    datasetCount: s.optional(s.int()),
    dataStorage: s.optional(s.int()),
    _keysMap: {
      identityId: "IdentityId",
      identityPoolId: "IdentityPoolId",
      lastModifiedDate: "LastModifiedDate",
      datasetCount: "DatasetCount",
      dataStorage: "DataStorage",
    },
  },
  { additionalProperties: s.json() },
);
