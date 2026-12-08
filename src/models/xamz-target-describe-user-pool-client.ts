import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeUserPoolClient = {
  AwsCognitoIdentityProviderServiceDescribeUserPoolClient:
    "AWSCognitoIdentityProviderService.DescribeUserPoolClient",
} as const;
export type XAmzTargetDescribeUserPoolClient =
  | (typeof XAmzTargetDescribeUserPoolClient)[keyof typeof XAmzTargetDescribeUserPoolClient]
  | (string & {});

export const xAmzTargetDescribeUserPoolClientSchema: EnumSchema<XAmzTargetDescribeUserPoolClient> =
  s.enumOf<XAmzTargetDescribeUserPoolClient>(XAmzTargetDescribeUserPoolClient);
