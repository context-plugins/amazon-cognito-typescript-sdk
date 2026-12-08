import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUserPoolClientSessionConfiguration = {
  AwsCognitoIdentityProviderServiceGetUserPoolClientSessionConfiguration:
    "AWSCognitoIdentityProviderService.GetUserPoolClientSessionConfiguration",
} as const;
export type XAmzTargetGetUserPoolClientSessionConfiguration =
  | (typeof XAmzTargetGetUserPoolClientSessionConfiguration)[keyof typeof XAmzTargetGetUserPoolClientSessionConfiguration]
  | (string & {});

export const xAmzTargetGetUserPoolClientSessionConfigurationSchema: EnumSchema<XAmzTargetGetUserPoolClientSessionConfiguration> =
  s.enumOf<XAmzTargetGetUserPoolClientSessionConfiguration>(XAmzTargetGetUserPoolClientSessionConfiguration);
