import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeUserPoolDomain = {
  AwsCognitoIdentityProviderServiceDescribeUserPoolDomain:
    "AWSCognitoIdentityProviderService.DescribeUserPoolDomain",
} as const;
export type XAmzTargetDescribeUserPoolDomain =
  | (typeof XAmzTargetDescribeUserPoolDomain)[keyof typeof XAmzTargetDescribeUserPoolDomain]
  | (string & {});

export const xAmzTargetDescribeUserPoolDomainSchema: EnumSchema<XAmzTargetDescribeUserPoolDomain> =
  s.enumOf<XAmzTargetDescribeUserPoolDomain>(XAmzTargetDescribeUserPoolDomain);
