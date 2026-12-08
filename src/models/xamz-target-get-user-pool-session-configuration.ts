import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUserPoolSessionConfiguration = {
  AwsCognitoIdentityProviderServiceGetUserPoolSessionConfiguration:
    "AWSCognitoIdentityProviderService.GetUserPoolSessionConfiguration",
} as const;
export type XAmzTargetGetUserPoolSessionConfiguration =
  | (typeof XAmzTargetGetUserPoolSessionConfiguration)[keyof typeof XAmzTargetGetUserPoolSessionConfiguration]
  | (string & {});

export const xAmzTargetGetUserPoolSessionConfigurationSchema: EnumSchema<XAmzTargetGetUserPoolSessionConfiguration> =
  s.enumOf<XAmzTargetGetUserPoolSessionConfiguration>(XAmzTargetGetUserPoolSessionConfiguration);
