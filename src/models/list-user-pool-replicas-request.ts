import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListUserPoolReplicasRequest = {
  /** The ID of the user pool for which to list replicas. */
  userPoolId: string;
  /**
   * A pagination token for retrieving the next page of results. If this parameter is omitted, the
   * operation returns the first page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserPoolReplicasRequestSchema: Schema<ListUserPoolReplicasRequest> =
  s.object<ListUserPoolReplicasRequest>(
    {
      userPoolId: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
