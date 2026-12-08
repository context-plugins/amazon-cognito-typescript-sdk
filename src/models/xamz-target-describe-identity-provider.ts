import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeIdentityProvider = {
  AwsCognitoIdentityProviderServiceDescribeIdentityProvider:
    "AWSCognitoIdentityProviderService.DescribeIdentityProvider",
} as const;
export type XAmzTargetDescribeIdentityProvider =
  | (typeof XAmzTargetDescribeIdentityProvider)[keyof typeof XAmzTargetDescribeIdentityProvider]
  | (string & {});

export const xAmzTargetDescribeIdentityProviderSchema: EnumSchema<XAmzTargetDescribeIdentityProvider> =
  s.enumOf<XAmzTargetDescribeIdentityProvider>(XAmzTargetDescribeIdentityProvider);
