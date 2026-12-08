import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetChangePassword = {
  AwsCognitoIdentityProviderServiceChangePassword: "AWSCognitoIdentityProviderService.ChangePassword",
} as const;
export type XAmzTargetChangePassword =
  | (typeof XAmzTargetChangePassword)[keyof typeof XAmzTargetChangePassword]
  | (string & {});

export const xAmzTargetChangePasswordSchema: EnumSchema<XAmzTargetChangePassword> =
  s.enumOf<XAmzTargetChangePassword>(XAmzTargetChangePassword);
