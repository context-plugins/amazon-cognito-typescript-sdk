import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTerms = {
  AwsCognitoIdentityProviderServiceDescribeTerms: "AWSCognitoIdentityProviderService.DescribeTerms",
} as const;
export type XAmzTargetDescribeTerms =
  | (typeof XAmzTargetDescribeTerms)[keyof typeof XAmzTargetDescribeTerms]
  | (string & {});

export const xAmzTargetDescribeTermsSchema: EnumSchema<XAmzTargetDescribeTerms> =
  s.enumOf<XAmzTargetDescribeTerms>(XAmzTargetDescribeTerms);
