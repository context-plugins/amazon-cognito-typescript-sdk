import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRiskConfiguration = {
  AwsCognitoIdentityProviderServiceDescribeRiskConfiguration:
    "AWSCognitoIdentityProviderService.DescribeRiskConfiguration",
} as const;
export type XAmzTargetDescribeRiskConfiguration =
  | (typeof XAmzTargetDescribeRiskConfiguration)[keyof typeof XAmzTargetDescribeRiskConfiguration]
  | (string & {});

export const xAmzTargetDescribeRiskConfigurationSchema: EnumSchema<XAmzTargetDescribeRiskConfiguration> =
  s.enumOf<XAmzTargetDescribeRiskConfiguration>(XAmzTargetDescribeRiskConfiguration);
