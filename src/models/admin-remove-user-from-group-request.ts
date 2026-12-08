import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdminRemoveUserFromGroupRequest = {
  /** The ID of the user pool that contains the group and the user that you want to remove. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /** The name of the group that you want to remove the user from, for example MyTestGroup. */
  groupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminRemoveUserFromGroupRequestSchema: Schema<AdminRemoveUserFromGroupRequest> =
  s.object<AdminRemoveUserFromGroupRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      groupName: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        groupName: "GroupName",
      },
    },
    { additionalProperties: s.json() },
  );
