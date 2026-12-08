import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteUserPoolReplica = {
  AwsCognitoIdentityProviderServiceDeleteUserPoolReplica:
    "AWSCognitoIdentityProviderService.DeleteUserPoolReplica",
} as const;
export type XAmzTargetDeleteUserPoolReplica =
  | (typeof XAmzTargetDeleteUserPoolReplica)[keyof typeof XAmzTargetDeleteUserPoolReplica]
  | (string & {});

export const xAmzTargetDeleteUserPoolReplicaSchema: EnumSchema<XAmzTargetDeleteUserPoolReplica> =
  s.enumOf<XAmzTargetDeleteUserPoolReplica>(XAmzTargetDeleteUserPoolReplica);
