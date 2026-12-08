import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the replica. CREATING The replica is being created. INACTIVE The replica
 * has been created, but is not accepting requests for end-users. Administrator configuration
 * operations are supported. ACTIVE The replica is available for both end-user and administrator
 * operations. DELETING The replica is being deleted.
 */
export const StatusAmazonCognitoIdentityProviderUserPoolReplicaApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Deleting: "DELETING",
} as const;
export type StatusAmazonCognitoIdentityProviderUserPoolReplicaApi =
  | (typeof StatusAmazonCognitoIdentityProviderUserPoolReplicaApi)[keyof typeof StatusAmazonCognitoIdentityProviderUserPoolReplicaApi]
  | (string & {});

export const statusAmazonCognitoIdentityProviderUserPoolReplicaApiSchema: EnumSchema<StatusAmazonCognitoIdentityProviderUserPoolReplicaApi> =
  s.enumOf<StatusAmazonCognitoIdentityProviderUserPoolReplicaApi>(
    StatusAmazonCognitoIdentityProviderUserPoolReplicaApi,
  );
