import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPoolReplicaTypeSchema, type UserPoolReplicaType } from "./user-pool-replica-type.js";

export type DeleteUserPoolReplicaResponse = {
  userPoolReplica?: UserPoolReplicaType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserPoolReplicaResponseSchema: Schema<DeleteUserPoolReplicaResponse> =
  s.object<DeleteUserPoolReplicaResponse>(
    {
      userPoolReplica: s.optional(s.lazy(() => userPoolReplicaTypeSchema)),
      _keysMap: {
        userPoolReplica: "UserPoolReplica",
      },
    },
    { additionalProperties: s.json() },
  );
