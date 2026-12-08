import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi = {
  AwsCognitoIdentityProviderServiceCreateUserPoolReplica:
    "AWSCognitoIdentityProviderService.CreateUserPoolReplica",
} as const;
export type XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi =
  | (typeof XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi)[keyof typeof XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi]
  | (string & {});

export const xAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApiSchema: EnumSchema<XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi> =
  s.enumOf<XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi>(
    XAmzTargetAmazonCognitoIdentityProviderUserPoolReplicaApi,
  );
