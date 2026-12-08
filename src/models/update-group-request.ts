import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGroupRequest = {
  /** The name of the group that you want to update. */
  groupName: string;
  /** The ID of the user pool that contains the group you want to update. */
  userPoolId: string;
  /** A new description of the existing group. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role that you want to associate with the group. The
   * role assignment contributes to the cognito:roles and cognito:preferred_role claims in group
   * members' tokens.
   */
  roleArn?: string;
  /**
   * A non-negative integer value that specifies the precedence of this group relative to the other
   * groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups
   * with lower Precedence values take precedence over groups with higher or null Precedence values.
   * If a user belongs to two or more groups, it is the group with the lowest precedence value whose
   * role ARN is given in the user's tokens for the cognito:roles and cognito:preferred_role claims.
   * Two groups can have the same Precedence value. If this happens, neither group takes precedence
   * over the other. If two gro
   */
  precedence?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGroupRequestSchema: Schema<UpdateGroupRequest> = s.object<UpdateGroupRequest>(
  {
    groupName: s.string(),
    userPoolId: s.string(),
    description: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    precedence: s.optional(s.int()),
    _keysMap: {
      groupName: "GroupName",
      userPoolId: "UserPoolId",
      description: "Description",
      roleArn: "RoleArn",
      precedence: "Precedence",
    },
  },
  { additionalProperties: s.json() },
);
