import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConfirmSignUp = {
  AwsCognitoIdentityProviderServiceConfirmSignUp: "AWSCognitoIdentityProviderService.ConfirmSignUp",
} as const;
export type XAmzTargetConfirmSignUp =
  | (typeof XAmzTargetConfirmSignUp)[keyof typeof XAmzTargetConfirmSignUp]
  | (string & {});

export const xAmzTargetConfirmSignUpSchema: EnumSchema<XAmzTargetConfirmSignUp> =
  s.enumOf<XAmzTargetConfirmSignUp>(XAmzTargetConfirmSignUp);
