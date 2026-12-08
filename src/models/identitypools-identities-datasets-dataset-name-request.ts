import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordPatchSchema, type RecordPatch } from "./record-patch.js";

export type IdentitypoolsIdentitiesDatasetsDatasetNameRequest = {
  /** The unique ID generated for this device by Cognito. */
  deviceId?: string;
  /** A list of patch operations. */
  recordPatches?: RecordPatch[];
  /**
   * The SyncSessionToken returned by a previous call to ListRecords for this dataset and identity.
   */
  syncSessionToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitypoolsIdentitiesDatasetsDatasetNameRequestSchema: Schema<IdentitypoolsIdentitiesDatasetsDatasetNameRequest> =
  s.object<IdentitypoolsIdentitiesDatasetsDatasetNameRequest>(
    {
      deviceId: s.optional(s.string()),
      recordPatches: s.optional(s.array(s.lazy(() => recordPatchSchema))),
      syncSessionToken: s.string(),
      _keysMap: {
        deviceId: "DeviceId",
        recordPatches: "RecordPatches",
        syncSessionToken: "SyncSessionToken",
      },
    },
    { additionalProperties: s.json() },
  );
