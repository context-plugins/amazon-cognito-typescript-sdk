import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConfirmForgotPassword = {
  AwsCognitoIdentityProviderServiceConfirmForgotPassword:
    "AWSCognitoIdentityProviderService.ConfirmForgotPassword",
} as const;
export type XAmzTargetConfirmForgotPassword =
  | (typeof XAmzTargetConfirmForgotPassword)[keyof typeof XAmzTargetConfirmForgotPassword]
  | (string & {});

export const xAmzTargetConfirmForgotPasswordSchema: EnumSchema<XAmzTargetConfirmForgotPassword> =
  s.enumOf<XAmzTargetConfirmForgotPassword>(XAmzTargetConfirmForgotPassword);
