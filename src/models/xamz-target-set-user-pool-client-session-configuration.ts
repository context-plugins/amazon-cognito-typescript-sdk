import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetUserPoolClientSessionConfiguration = {
  AwsCognitoIdentityProviderServiceSetUserPoolClientSessionConfiguration:
    "AWSCognitoIdentityProviderService.SetUserPoolClientSessionConfiguration",
} as const;
export type XAmzTargetSetUserPoolClientSessionConfiguration =
  | (typeof XAmzTargetSetUserPoolClientSessionConfiguration)[keyof typeof XAmzTargetSetUserPoolClientSessionConfiguration]
  | (string & {});

export const xAmzTargetSetUserPoolClientSessionConfigurationSchema: EnumSchema<XAmzTargetSetUserPoolClientSessionConfiguration> =
  s.enumOf<XAmzTargetSetUserPoolClientSessionConfiguration>(XAmzTargetSetUserPoolClientSessionConfiguration);
