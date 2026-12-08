import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPoolReplicaTypeSchema, type UserPoolReplicaType } from "./user-pool-replica-type.js";

export type CreateUserPoolReplicaResponse = {
  userPoolReplica?: UserPoolReplicaType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserPoolReplicaResponseSchema: Schema<CreateUserPoolReplicaResponse> =
  s.object<CreateUserPoolReplicaResponse>(
    {
      userPoolReplica: s.optional(s.lazy(() => userPoolReplicaTypeSchema)),
      _keysMap: {
        userPoolReplica: "UserPoolReplica",
      },
    },
    { additionalProperties: s.json() },
  );
