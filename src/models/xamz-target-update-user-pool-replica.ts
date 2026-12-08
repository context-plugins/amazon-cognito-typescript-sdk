import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateUserPoolReplica = {
  AwsCognitoIdentityProviderServiceUpdateUserPoolReplica:
    "AWSCognitoIdentityProviderService.UpdateUserPoolReplica",
} as const;
export type XAmzTargetUpdateUserPoolReplica =
  | (typeof XAmzTargetUpdateUserPoolReplica)[keyof typeof XAmzTargetUpdateUserPoolReplica]
  | (string & {});

export const xAmzTargetUpdateUserPoolReplicaSchema: EnumSchema<XAmzTargetUpdateUserPoolReplica> =
  s.enumOf<XAmzTargetUpdateUserPoolReplica>(XAmzTargetUpdateUserPoolReplica);
