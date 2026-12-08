import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateUserPoolReplicaRequest = {
  /** The ID of the user pool to replicate. */
  userPoolId: string;
  /** The Amazon Web Services Region where you want to create the replica user pool. */
  regionName: string;
  /**
   * A map of tags to assign to the replica user pool. Each tag consists of a key and an optional
   * value, both of which you define. You can maintain tags independently on replica user pools.
   */
  userPoolTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserPoolReplicaRequestSchema: Schema<CreateUserPoolReplicaRequest> =
  s.object<CreateUserPoolReplicaRequest>(
    {
      userPoolId: s.string(),
      regionName: s.string(),
      userPoolTags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        userPoolId: "UserPoolId",
        regionName: "RegionName",
        userPoolTags: "UserPoolTags",
      },
    },
    { additionalProperties: s.json() },
  );
