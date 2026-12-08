import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListUserPoolsRequest = {
  /**
   * This API operation returns a limited number of results. The pagination token is an identifier
   * that you can present in an additional API request with the same parameters. When you include
   * the pagination token, Amazon Cognito returns the next set of items after the current list.
   * Subsequent requests return a new pagination token. By use of this token, you can paginate
   * through the full list of items.
   */
  nextToken?: string;
  /** The maximum number of user pools that you want Amazon Cognito to return in the response. */
  maxResults: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserPoolsRequestSchema: Schema<ListUserPoolsRequest> = s.object<ListUserPoolsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.int(),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
