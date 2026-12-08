import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLogDeliveryConfiguration = {
  AwsCognitoIdentityProviderServiceGetLogDeliveryConfiguration:
    "AWSCognitoIdentityProviderService.GetLogDeliveryConfiguration",
} as const;
export type XAmzTargetGetLogDeliveryConfiguration =
  | (typeof XAmzTargetGetLogDeliveryConfiguration)[keyof typeof XAmzTargetGetLogDeliveryConfiguration]
  | (string & {});

export const xAmzTargetGetLogDeliveryConfigurationSchema: EnumSchema<XAmzTargetGetLogDeliveryConfiguration> =
  s.enumOf<XAmzTargetGetLogDeliveryConfiguration>(XAmzTargetGetLogDeliveryConfiguration);
