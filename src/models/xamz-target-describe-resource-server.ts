import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeResourceServer = {
  AwsCognitoIdentityProviderServiceDescribeResourceServer:
    "AWSCognitoIdentityProviderService.DescribeResourceServer",
} as const;
export type XAmzTargetDescribeResourceServer =
  | (typeof XAmzTargetDescribeResourceServer)[keyof typeof XAmzTargetDescribeResourceServer]
  | (string & {});

export const xAmzTargetDescribeResourceServerSchema: EnumSchema<XAmzTargetDescribeResourceServer> =
  s.enumOf<XAmzTargetDescribeResourceServer>(XAmzTargetDescribeResourceServer);
