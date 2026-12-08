import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListUsersRequest = {
  /** The ID of the user pool where you want to display or search for users. */
  userPoolId: string;
  /**
   * A JSON array of user attribute names, for example given_name, that you want Amazon Cognito to
   * include in the response for each user. When you don't provide an AttributesToGet parameter,
   * Amazon Cognito returns all attributes for each user. Use AttributesToGet with required
   * attributes in your user pool, or in conjunction with Filter. Amazon Cognito returns an error if
   * not all users in the results have set a value for the attribute you request. Attributes that
   * you can't filter on, including custom attributes, must have a value set in every user profile
   * before an AttributesToGet parameter returns
   */
  attributesToGet?: string[];
  /**
   * The maximum number of users that you want Amazon Cognito to return in the response. In some SDK
   * contexts, this operation might return fewer items than you specify in the Limit parameter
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
  paginationToken?: string;
  /**
   * A filter string of the form "AttributeName Filter-Type "AttributeValue". Quotation marks within
   * the filter string must be escaped using the backslash (\) character. For example, "family_name
   * = \"Reddy\"". AttributeName: The name of the attribute to search for. You can only search for
   * one attribute at a time. Filter-Type: For an exact match, use =, for example, "given_name =
   * \"Jon\"". For a prefix ("starts with") match, use ^=, for example, "given_name ^= \"Jon\"".
   * AttributeValue: The attribute value that must be matched for each user. If the filter string is
   * empty, ListUsers returns all users
   */
  filter?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsersRequestSchema: Schema<ListUsersRequest> = s.object<ListUsersRequest>(
  {
    userPoolId: s.string(),
    attributesToGet: s.optional(s.array(s.string())),
    limit: s.optional(s.int()),
    paginationToken: s.optional(s.string()),
    filter: s.optional(s.string()),
    _keysMap: {
      userPoolId: "UserPoolId",
      attributesToGet: "AttributesToGet",
      limit: "Limit",
      paginationToken: "PaginationToken",
      filter: "Filter",
    },
  },
  { additionalProperties: s.json() },
);
