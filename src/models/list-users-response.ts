import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userTypeSchema, type UserType } from "./user-type.js";

export type ListUsersResponse = {
  /**
   * An array of user pool users who match your query, and their attributes. Between different
   * requests, you might observe variations in the sequence that users in this response object are
   * sorted into. The sort order of users isn't guaranteed to follow a single pattern, but the
   * paginated list from a single chain of requests won't return duplicates.
   */
  users?: UserType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  paginationToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsersResponseSchema: Schema<ListUsersResponse> = s.object<ListUsersResponse>(
  {
    users: s.optional(s.array(s.lazy(() => userTypeSchema))),
    paginationToken: s.optional(s.string()),
    _keysMap: {
      users: "Users",
      paginationToken: "PaginationToken",
    },
  },
  { additionalProperties: s.json() },
);
