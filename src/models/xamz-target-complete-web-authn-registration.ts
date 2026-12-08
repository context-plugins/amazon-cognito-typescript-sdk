import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCompleteWebAuthnRegistration = {
  AwsCognitoIdentityProviderServiceCompleteWebAuthnRegistration:
    "AWSCognitoIdentityProviderService.CompleteWebAuthnRegistration",
} as const;
export type XAmzTargetCompleteWebAuthnRegistration =
  | (typeof XAmzTargetCompleteWebAuthnRegistration)[keyof typeof XAmzTargetCompleteWebAuthnRegistration]
  | (string & {});

export const xAmzTargetCompleteWebAuthnRegistrationSchema: EnumSchema<XAmzTargetCompleteWebAuthnRegistration> =
  s.enumOf<XAmzTargetCompleteWebAuthnRegistration>(XAmzTargetCompleteWebAuthnRegistration);
