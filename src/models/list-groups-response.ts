import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupTypeSchema, type GroupType } from "./group-type.js";

export type ListGroupsResponse = {
  /**
   * An array of groups and their details. Each entry that's returned includes description,
   * precedence, and IAM role values.
   */
  groups?: GroupType[];
  /**
   * The identifier that Amazon Cognito returned with the previous request to this operation. When
   * you include a pagination token in your request, Amazon Cognito returns the next set of items in
   * the list. By use of this token, you can paginate through the full list of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupsResponseSchema: Schema<ListGroupsResponse> = s.object<ListGroupsResponse>(
  {
    groups: s.optional(s.array(s.lazy(() => groupTypeSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      groups: "Groups",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
