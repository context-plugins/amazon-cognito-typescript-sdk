import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSignUp = {
  AwsCognitoIdentityProviderServiceSignUp: "AWSCognitoIdentityProviderService.SignUp",
} as const;
export type XAmzTargetSignUp = (typeof XAmzTargetSignUp)[keyof typeof XAmzTargetSignUp] | (string & {});

export const xAmzTargetSignUpSchema: EnumSchema<XAmzTargetSignUp> =
  s.enumOf<XAmzTargetSignUp>(XAmzTargetSignUp);
