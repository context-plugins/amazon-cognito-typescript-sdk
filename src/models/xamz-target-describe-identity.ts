import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeIdentity = {
  AwsCognitoIdentityServiceDescribeIdentity: "AWSCognitoIdentityService.DescribeIdentity",
} as const;
export type XAmzTargetDescribeIdentity =
  | (typeof XAmzTargetDescribeIdentity)[keyof typeof XAmzTargetDescribeIdentity]
  | (string & {});

export const xAmzTargetDescribeIdentitySchema: EnumSchema<XAmzTargetDescribeIdentity> =
  s.enumOf<XAmzTargetDescribeIdentity>(XAmzTargetDescribeIdentity);
