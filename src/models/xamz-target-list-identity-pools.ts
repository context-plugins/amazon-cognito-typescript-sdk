import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIdentityPools = {
  AwsCognitoIdentityServiceListIdentityPools: "AWSCognitoIdentityService.ListIdentityPools",
} as const;
export type XAmzTargetListIdentityPools =
  | (typeof XAmzTargetListIdentityPools)[keyof typeof XAmzTargetListIdentityPools]
  | (string & {});

export const xAmzTargetListIdentityPoolsSchema: EnumSchema<XAmzTargetListIdentityPools> =
  s.enumOf<XAmzTargetListIdentityPools>(XAmzTargetListIdentityPools);
