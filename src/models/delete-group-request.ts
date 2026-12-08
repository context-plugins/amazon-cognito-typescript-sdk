import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteGroupRequest = {
  /** The name of the group that you want to delete. */
  groupName: string;
  /** The ID of the user pool where you want to delete the group. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteGroupRequestSchema: Schema<DeleteGroupRequest> = s.object<DeleteGroupRequest>(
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
