import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartWebAuthnRegistration = {
  AwsCognitoIdentityProviderServiceStartWebAuthnRegistration:
    "AWSCognitoIdentityProviderService.StartWebAuthnRegistration",
} as const;
export type XAmzTargetStartWebAuthnRegistration =
  | (typeof XAmzTargetStartWebAuthnRegistration)[keyof typeof XAmzTargetStartWebAuthnRegistration]
  | (string & {});

export const xAmzTargetStartWebAuthnRegistrationSchema: EnumSchema<XAmzTargetStartWebAuthnRegistration> =
  s.enumOf<XAmzTargetStartWebAuthnRegistration>(XAmzTargetStartWebAuthnRegistration);
