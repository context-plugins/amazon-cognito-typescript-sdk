import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserPoolReplicaRequest = {
  /** The ID of the user pool that contains the replica to delete. */
  userPoolId: string;
  /** The Amazon Web Services Region of the replica to delete. */
  regionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserPoolReplicaRequestSchema: Schema<DeleteUserPoolReplicaRequest> =
  s.object<DeleteUserPoolReplicaRequest>(
    {
      userPoolId: s.string(),
      regionName: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        regionName: "RegionName",
      },
    },
    { additionalProperties: s.json() },
  );
