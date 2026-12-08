import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentityPoolUsage = {
  /**
   * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
   * Amazon Cognito. GUID generation is unique within a region.
   */
  identityPoolId?: string;
  /** Number of sync sessions for the identity pool. */
  syncSessionsCount?: number;
  /** Data storage information for the identity pool. */
  dataStorage?: number;
  /** Date on which the identity pool was last modified. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityPoolUsageSchema: Schema<IdentityPoolUsage> = s.object<IdentityPoolUsage>(
  {
    identityPoolId: s.optional(s.string()),
    syncSessionsCount: s.optional(s.int()),
    dataStorage: s.optional(s.int()),
    lastModifiedDate: s.optional(s.dateTime()),
    _keysMap: {
      identityPoolId: "IdentityPoolId",
      syncSessionsCount: "SyncSessionsCount",
      dataStorage: "DataStorage",
      lastModifiedDate: "LastModifiedDate",
    },
  },
  { additionalProperties: s.json() },
);
