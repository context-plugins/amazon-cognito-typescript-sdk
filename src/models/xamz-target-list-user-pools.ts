import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUserPools = {
  AwsCognitoIdentityProviderServiceListUserPools: "AWSCognitoIdentityProviderService.ListUserPools",
} as const;
export type XAmzTargetListUserPools =
  | (typeof XAmzTargetListUserPools)[keyof typeof XAmzTargetListUserPools]
  | (string & {});

export const xAmzTargetListUserPoolsSchema: EnumSchema<XAmzTargetListUserPools> =
  s.enumOf<XAmzTargetListUserPools>(XAmzTargetListUserPools);
