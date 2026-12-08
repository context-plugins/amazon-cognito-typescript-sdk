import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetLogDeliveryConfiguration = {
  AwsCognitoIdentityProviderServiceSetLogDeliveryConfiguration:
    "AWSCognitoIdentityProviderService.SetLogDeliveryConfiguration",
} as const;
export type XAmzTargetSetLogDeliveryConfiguration =
  | (typeof XAmzTargetSetLogDeliveryConfiguration)[keyof typeof XAmzTargetSetLogDeliveryConfiguration]
  | (string & {});

export const xAmzTargetSetLogDeliveryConfigurationSchema: EnumSchema<XAmzTargetSetLogDeliveryConfiguration> =
  s.enumOf<XAmzTargetSetLogDeliveryConfiguration>(XAmzTargetSetLogDeliveryConfiguration);
