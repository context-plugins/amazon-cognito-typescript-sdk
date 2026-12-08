import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupType = {
  /** The name of the group. */
  groupName?: string;
  /** The ID of the user pool that contains the group. */
  userPoolId?: string;
  /** A friendly description of the group. */
  description?: string;
  /**
   * The ARN of the IAM role associated with the group. If a group has the highest priority of a
   * user's groups, users who authenticate with an identity pool get credentials for the RoleArn
   * that's associated with the group.
   */
  roleArn?: string;
  /**
   * A non-negative integer value that specifies the precedence of this group relative to the other
   * groups that a user can belong to in the user pool. Zero is the highest precedence value. Groups
   * with lower Precedence values take precedence over groups with higher ornull Precedence values.
   * If a user belongs to two or more groups, it is the group with the lowest precedence value whose
   * role ARN is given in the user's tokens for the cognito:roles and cognito:preferred_role claims.
   * Two groups can have the same Precedence value. If this happens, neither group takes precedence
   * over the other. If two grou
   */
  precedence?: number;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  lastModifiedDate?: Date;
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupTypeSchema: Schema<GroupType> = s.object<GroupType>(
  {
    groupName: s.optional(s.string()),
    userPoolId: s.optional(s.string()),
    description: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    precedence: s.optional(s.int()),
    lastModifiedDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    _keysMap: {
      groupName: "GroupName",
      userPoolId: "UserPoolId",
      description: "Description",
      roleArn: "RoleArn",
      precedence: "Precedence",
      lastModifiedDate: "LastModifiedDate",
      creationDate: "CreationDate",
    },
  },
  { additionalProperties: s.json() },
);
