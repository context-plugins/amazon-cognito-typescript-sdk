import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUserPoolReplicas = {
  AwsCognitoIdentityProviderServiceListUserPoolReplicas:
    "AWSCognitoIdentityProviderService.ListUserPoolReplicas",
} as const;
export type XAmzTargetListUserPoolReplicas =
  | (typeof XAmzTargetListUserPoolReplicas)[keyof typeof XAmzTargetListUserPoolReplicas]
  | (string & {});

export const xAmzTargetListUserPoolReplicasSchema: EnumSchema<XAmzTargetListUserPoolReplicas> =
  s.enumOf<XAmzTargetListUserPoolReplicas>(XAmzTargetListUserPoolReplicas);
