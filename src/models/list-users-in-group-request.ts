import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListUsersInGroupRequest = {
  /** The ID of the user pool where you want to view the membership of the requested group. */
  userPoolId: string;
  /** The name of the group that you want to query for user membership. */
  groupName: string;
  /**
   * The maximum number of groups that you want Amazon Cognito to return in the response. In some
   * SDK contexts, this operation might return fewer items than you specify in the Limit parameter
   * without having reached the end of the full list. If the response contains a PaginationToken,
   * then there are more results.
   */
  limit?: number;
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

export const listUsersInGroupRequestSchema: Schema<ListUsersInGroupRequest> =
  s.object<ListUsersInGroupRequest>(
    {
      userPoolId: s.string(),
      groupName: s.string(),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        groupName: "GroupName",
        limit: "Limit",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
