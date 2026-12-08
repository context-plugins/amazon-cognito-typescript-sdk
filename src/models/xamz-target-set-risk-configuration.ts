import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetRiskConfiguration = {
  AwsCognitoIdentityProviderServiceSetRiskConfiguration:
    "AWSCognitoIdentityProviderService.SetRiskConfiguration",
} as const;
export type XAmzTargetSetRiskConfiguration =
  | (typeof XAmzTargetSetRiskConfiguration)[keyof typeof XAmzTargetSetRiskConfiguration]
  | (string & {});

export const xAmzTargetSetRiskConfigurationSchema: EnumSchema<XAmzTargetSetRiskConfiguration> =
  s.enumOf<XAmzTargetSetRiskConfiguration>(XAmzTargetSetRiskConfiguration);
