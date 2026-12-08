import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminConfirmSignUp = {
  AwsCognitoIdentityProviderServiceAdminConfirmSignUp: "AWSCognitoIdentityProviderService.AdminConfirmSignUp",
} as const;
export type XAmzTargetAdminConfirmSignUp =
  | (typeof XAmzTargetAdminConfirmSignUp)[keyof typeof XAmzTargetAdminConfirmSignUp]
  | (string & {});

export const xAmzTargetAdminConfirmSignUpSchema: EnumSchema<XAmzTargetAdminConfirmSignUp> =
  s.enumOf<XAmzTargetAdminConfirmSignUp>(XAmzTargetAdminConfirmSignUp);
