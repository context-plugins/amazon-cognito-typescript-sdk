import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetForgotPassword = {
  AwsCognitoIdentityProviderServiceForgotPassword: "AWSCognitoIdentityProviderService.ForgotPassword",
} as const;
export type XAmzTargetForgotPassword =
  | (typeof XAmzTargetForgotPassword)[keyof typeof XAmzTargetForgotPassword]
  | (string & {});

export const xAmzTargetForgotPasswordSchema: EnumSchema<XAmzTargetForgotPassword> =
  s.enumOf<XAmzTargetForgotPassword>(XAmzTargetForgotPassword);
