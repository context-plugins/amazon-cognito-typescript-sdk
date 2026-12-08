import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status to set for the replica. Valid values are ACTIVE and INACTIVE. */
export const StatusUpdateUserPoolReplicaRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusUpdateUserPoolReplicaRequest =
  | (typeof StatusUpdateUserPoolReplicaRequest)[keyof typeof StatusUpdateUserPoolReplicaRequest]
  | (string & {});

export const statusUpdateUserPoolReplicaRequestSchema: EnumSchema<StatusUpdateUserPoolReplicaRequest> =
  s.enumOf<StatusUpdateUserPoolReplicaRequest>(StatusUpdateUserPoolReplicaRequest);
