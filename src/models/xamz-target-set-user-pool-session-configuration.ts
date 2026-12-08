import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetUserPoolSessionConfiguration = {
  AwsCognitoIdentityProviderServiceSetUserPoolSessionConfiguration:
    "AWSCognitoIdentityProviderService.SetUserPoolSessionConfiguration",
} as const;
export type XAmzTargetSetUserPoolSessionConfiguration =
  | (typeof XAmzTargetSetUserPoolSessionConfiguration)[keyof typeof XAmzTargetSetUserPoolSessionConfiguration]
  | (string & {});

export const xAmzTargetSetUserPoolSessionConfigurationSchema: EnumSchema<XAmzTargetSetUserPoolSessionConfiguration> =
  s.enumOf<XAmzTargetSetUserPoolSessionConfiguration>(XAmzTargetSetUserPoolSessionConfiguration);
