import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminListUserAuthEventsRequest = {
  /** The Id of the user pool that contains the user profile with the logged events. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /**
   * The maximum number of authentication events to return. Returns 60 events if you set MaxResults
   * to 0, or if you don't include a MaxResults parameter.
   */
  maxResults?: number;
  /**
   * This API operation returns a limited number of results. The pagination token is an identifier
   * that you can present in an additional API request with the same parameters. When you include
   * the pagination token, Amazon Cognito returns the next set of items after the current list.
   * Subsequent requests return a new pagination token. By use of this token, you can paginate
   * through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminListUserAuthEventsRequestSchema: Schema<AdminListUserAuthEventsRequest> =
  s.object<AdminListUserAuthEventsRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
