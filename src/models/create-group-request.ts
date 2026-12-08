import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGroupRequest = {
  /** A name for the group. This name must be unique in your user pool. */
  groupName: string;
  /** The ID of the user pool where you want to create a user group. */
  userPoolId: string;
  /** A description of the group that you're creating. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) for the IAM role that you want to associate with the group. A
   * group role primarily declares a preferred role for the credentials that you get from an
   * identity pool. Amazon Cognito ID tokens have a cognito:preferred_role claim that presents the
   * highest-precedence group that a user belongs to. Both ID and access tokens also contain a
   * cognito:groups claim that list all the groups that a user is a member of.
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

export const createGroupRequestSchema: Schema<CreateGroupRequest> = s.object<CreateGroupRequest>(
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
