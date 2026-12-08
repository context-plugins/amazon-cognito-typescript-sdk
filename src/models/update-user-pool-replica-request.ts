import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusUpdateUserPoolReplicaRequestSchema,
  type StatusUpdateUserPoolReplicaRequest,
} from "./status-update-user-pool-replica-request.js";

export type UpdateUserPoolReplicaRequest = {
  /** The ID of the user pool that contains the replica to update. */
  userPoolId: string;
  /** The Amazon Web Services Region of the replica to update. */
  regionName: string;
  /** The status to set for the replica. Valid values are ACTIVE and INACTIVE. */
  status: StatusUpdateUserPoolReplicaRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateUserPoolReplicaRequestSchema: Schema<UpdateUserPoolReplicaRequest> =
  s.object<UpdateUserPoolReplicaRequest>(
    {
      userPoolId: s.string(),
      regionName: s.string(),
      status: statusUpdateUserPoolReplicaRequestSchema,
      _keysMap: {
        userPoolId: "UserPoolId",
        regionName: "RegionName",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
