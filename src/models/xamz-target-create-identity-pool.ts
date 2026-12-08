import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateIdentityPool = {
  AwsCognitoIdentityServiceCreateIdentityPool: "AWSCognitoIdentityService.CreateIdentityPool",
} as const;
export type XAmzTargetCreateIdentityPool =
  | (typeof XAmzTargetCreateIdentityPool)[keyof typeof XAmzTargetCreateIdentityPool]
  | (string & {});

export const xAmzTargetCreateIdentityPoolSchema: EnumSchema<XAmzTargetCreateIdentityPool> =
  s.enumOf<XAmzTargetCreateIdentityPool>(XAmzTargetCreateIdentityPool);
