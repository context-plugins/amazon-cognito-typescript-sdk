import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminListUserSessionsRequest = {
  /** The ID of the user pool that contains the user. */
  userPoolId: string;
  /** The username of the user whose sessions you want to list. */
  username: string;
  /**
   * A pagination token that Amazon Cognito returned in a previous response. Use this value to
   * retrieve the next page of results if a NextToken was included in a prior response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminListUserSessionsRequestSchema: Schema<AdminListUserSessionsRequest> =
  s.object<AdminListUserSessionsRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
