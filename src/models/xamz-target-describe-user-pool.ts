import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeUserPool = {
  AwsCognitoIdentityProviderServiceDescribeUserPool: "AWSCognitoIdentityProviderService.DescribeUserPool",
} as const;
export type XAmzTargetDescribeUserPool =
  | (typeof XAmzTargetDescribeUserPool)[keyof typeof XAmzTargetDescribeUserPool]
  | (string & {});

export const xAmzTargetDescribeUserPoolSchema: EnumSchema<XAmzTargetDescribeUserPool> =
  s.enumOf<XAmzTargetDescribeUserPool>(XAmzTargetDescribeUserPool);
