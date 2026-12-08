import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeUserImportJob = {
  AwsCognitoIdentityProviderServiceDescribeUserImportJob:
    "AWSCognitoIdentityProviderService.DescribeUserImportJob",
} as const;
export type XAmzTargetDescribeUserImportJob =
  | (typeof XAmzTargetDescribeUserImportJob)[keyof typeof XAmzTargetDescribeUserImportJob]
  | (string & {});

export const xAmzTargetDescribeUserImportJobSchema: EnumSchema<XAmzTargetDescribeUserImportJob> =
  s.enumOf<XAmzTargetDescribeUserImportJob>(XAmzTargetDescribeUserImportJob);
