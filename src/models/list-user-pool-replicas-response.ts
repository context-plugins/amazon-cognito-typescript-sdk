import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPoolReplicaTypeSchema, type UserPoolReplicaType } from "./user-pool-replica-type.js";

export type ListUserPoolReplicasResponse = {
  /** A list of user pool replicas, including information about their status, role, and Region. */
  userPoolReplicas?: UserPoolReplicaType[];
  /**
   * A pagination token for retrieving the next page of results. If this value is null, there are no
   * more results to retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserPoolReplicasResponseSchema: Schema<ListUserPoolReplicasResponse> =
  s.object<ListUserPoolReplicasResponse>(
    {
      userPoolReplicas: s.optional(s.array(s.lazy(() => userPoolReplicaTypeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userPoolReplicas: "UserPoolReplicas",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
