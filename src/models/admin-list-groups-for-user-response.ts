import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupTypeSchema, type GroupType } from "./group-type.js";

export type AdminListGroupsForUserResponse = {
  /** An array of groups and information about them. */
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

export const adminListGroupsForUserResponseSchema: Schema<AdminListGroupsForUserResponse> =
  s.object<AdminListGroupsForUserResponse>(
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
