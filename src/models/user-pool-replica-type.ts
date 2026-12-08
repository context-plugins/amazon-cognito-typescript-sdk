import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";
import {
  statusAmazonCognitoIdentityProviderUserPoolReplicaApiSchema,
  type StatusAmazonCognitoIdentityProviderUserPoolReplicaApi,
} from "./status-amazon-cognito-identity-provider-user-pool-replica-api.js";

export type UserPoolReplicaType = {
  /** The Amazon Web Services Region where the replica is located. */
  regionName?: string;
  /**
   * The current status of the replica. CREATING The replica is being created. INACTIVE The replica
   * has been created, but is not accepting requests for end-users. Administrator configuration
   * operations are supported. ACTIVE The replica is available for both end-user and administrator
   * operations. DELETING The replica is being deleted.
   */
  status?: StatusAmazonCognitoIdentityProviderUserPoolReplicaApi;
  /**
   * The role of the user pool replica that determines which API operations are enabled. PRIMARY The
   * primary replica supports all end user and administrator operations. SECONDARY The secondary
   * replica supports a limited set of end user and administrator operations. Generally, only
   * administrator operations that set configurations specific to the replica, and only end-user
   * operations that do not create or change attributes of a user are supported.
   */
  role?: Role;
  /** The Amazon Resource Name (ARN) of the replica user pool. */
  userPoolArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPoolReplicaTypeSchema: Schema<UserPoolReplicaType> = s.object<UserPoolReplicaType>(
  {
    regionName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonCognitoIdentityProviderUserPoolReplicaApiSchema)),
    role: s.optional(s.lazy(() => roleSchema)),
    userPoolArn: s.optional(s.string()),
    _keysMap: {
      regionName: "RegionName",
      status: "Status",
      role: "Role",
      userPoolArn: "UserPoolArn",
    },
  },
  { additionalProperties: s.json() },
);
