import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUserAttributeVerificationCode = {
  AwsCognitoIdentityProviderServiceGetUserAttributeVerificationCode:
    "AWSCognitoIdentityProviderService.GetUserAttributeVerificationCode",
} as const;
export type XAmzTargetGetUserAttributeVerificationCode =
  | (typeof XAmzTargetGetUserAttributeVerificationCode)[keyof typeof XAmzTargetGetUserAttributeVerificationCode]
  | (string & {});

export const xAmzTargetGetUserAttributeVerificationCodeSchema: EnumSchema<XAmzTargetGetUserAttributeVerificationCode> =
  s.enumOf<XAmzTargetGetUserAttributeVerificationCode>(XAmzTargetGetUserAttributeVerificationCode);
