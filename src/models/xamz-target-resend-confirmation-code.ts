import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetResendConfirmationCode = {
  AwsCognitoIdentityProviderServiceResendConfirmationCode:
    "AWSCognitoIdentityProviderService.ResendConfirmationCode",
} as const;
export type XAmzTargetResendConfirmationCode =
  | (typeof XAmzTargetResendConfirmationCode)[keyof typeof XAmzTargetResendConfirmationCode]
  | (string & {});

export const xAmzTargetResendConfirmationCodeSchema: EnumSchema<XAmzTargetResendConfirmationCode> =
  s.enumOf<XAmzTargetResendConfirmationCode>(XAmzTargetResendConfirmationCode);
