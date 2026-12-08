import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetGroupRequest = {
  /** The name of the group that you want to get information about. */
  groupName: string;
  /** The ID of the user pool that contains the group that you want to query. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGroupRequestSchema: Schema<GetGroupRequest> = s.object<GetGroupRequest>(
  {
    groupName: s.string(),
    userPoolId: s.string(),
    _keysMap: {
      groupName: "GroupName",
      userPoolId: "UserPoolId",
    },
  },
  { additionalProperties: s.json() },
);
