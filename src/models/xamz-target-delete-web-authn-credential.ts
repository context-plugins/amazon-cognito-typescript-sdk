import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteWebAuthnCredential = {
  AwsCognitoIdentityProviderServiceDeleteWebAuthnCredential:
    "AWSCognitoIdentityProviderService.DeleteWebAuthnCredential",
} as const;
export type XAmzTargetDeleteWebAuthnCredential =
  | (typeof XAmzTargetDeleteWebAuthnCredential)[keyof typeof XAmzTargetDeleteWebAuthnCredential]
  | (string & {});

export const xAmzTargetDeleteWebAuthnCredentialSchema: EnumSchema<XAmzTargetDeleteWebAuthnCredential> =
  s.enumOf<XAmzTargetDeleteWebAuthnCredential>(XAmzTargetDeleteWebAuthnCredential);
