import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPoolDescriptionTypeSchema, type UserPoolDescriptionType } from "./user-pool-description-type.js";

export type ListUserPoolsResponse = {
  /** An array of user pools and their configuration details. */
  userPools?: UserPoolDescriptionType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUserPoolsResponseSchema: Schema<ListUserPoolsResponse> = s.object<ListUserPoolsResponse>(
  {
    userPools: s.optional(s.array(s.lazy(() => userPoolDescriptionTypeSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      userPools: "UserPools",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
