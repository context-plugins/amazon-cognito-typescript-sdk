import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeIdentityPool = {
  AwsCognitoIdentityServiceDescribeIdentityPool: "AWSCognitoIdentityService.DescribeIdentityPool",
} as const;
export type XAmzTargetDescribeIdentityPool =
  | (typeof XAmzTargetDescribeIdentityPool)[keyof typeof XAmzTargetDescribeIdentityPool]
  | (string & {});

export const xAmzTargetDescribeIdentityPoolSchema: EnumSchema<XAmzTargetDescribeIdentityPool> =
  s.enumOf<XAmzTargetDescribeIdentityPool>(XAmzTargetDescribeIdentityPool);
