import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userTypeSchema, type UserType } from "./user-type.js";

export type ListUsersInGroupResponse = {
  /** An array of users who are members in the group, and their attributes. */
  users?: UserType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsersInGroupResponseSchema: Schema<ListUsersInGroupResponse> =
  s.object<ListUsersInGroupResponse>(
    {
      users: s.optional(s.array(s.lazy(() => userTypeSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        users: "Users",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
