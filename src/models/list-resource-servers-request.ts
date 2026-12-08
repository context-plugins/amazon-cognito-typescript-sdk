import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListResourceServersRequest = {
  /** The ID of the user pool where you want to list resource servers. */
  userPoolId: string;
  /**
   * The maximum number of resource servers that you want Amazon Cognito to return in the response.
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

export const listResourceServersRequestSchema: Schema<ListResourceServersRequest> =
  s.object<ListResourceServersRequest>(
    {
      userPoolId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
