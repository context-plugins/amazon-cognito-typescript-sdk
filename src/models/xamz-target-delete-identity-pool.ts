import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteIdentityPool = {
  AwsCognitoIdentityServiceDeleteIdentityPool: "AWSCognitoIdentityService.DeleteIdentityPool",
} as const;
export type XAmzTargetDeleteIdentityPool =
  | (typeof XAmzTargetDeleteIdentityPool)[keyof typeof XAmzTargetDeleteIdentityPool]
  | (string & {});

export const xAmzTargetDeleteIdentityPoolSchema: EnumSchema<XAmzTargetDeleteIdentityPool> =
  s.enumOf<XAmzTargetDeleteIdentityPool>(XAmzTargetDeleteIdentityPool);
