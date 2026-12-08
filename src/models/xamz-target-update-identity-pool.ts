import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateIdentityPool = {
  AwsCognitoIdentityServiceUpdateIdentityPool: "AWSCognitoIdentityService.UpdateIdentityPool",
} as const;
export type XAmzTargetUpdateIdentityPool =
  | (typeof XAmzTargetUpdateIdentityPool)[keyof typeof XAmzTargetUpdateIdentityPool]
  | (string & {});

export const xAmzTargetUpdateIdentityPoolSchema: EnumSchema<XAmzTargetUpdateIdentityPool> =
  s.enumOf<XAmzTargetUpdateIdentityPool>(XAmzTargetUpdateIdentityPool);
