import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTermsByClient = {
  AwsCognitoIdentityProviderServiceDescribeTermsByClient:
    "AWSCognitoIdentityProviderService.DescribeTermsByClient",
} as const;
export type XAmzTargetDescribeTermsByClient =
  | (typeof XAmzTargetDescribeTermsByClient)[keyof typeof XAmzTargetDescribeTermsByClient]
  | (string & {});

export const xAmzTargetDescribeTermsByClientSchema: EnumSchema<XAmzTargetDescribeTermsByClient> =
  s.enumOf<XAmzTargetDescribeTermsByClient>(XAmzTargetDescribeTermsByClient);
