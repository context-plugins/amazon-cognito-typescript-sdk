import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListWebAuthnCredentials = {
  AwsCognitoIdentityProviderServiceListWebAuthnCredentials:
    "AWSCognitoIdentityProviderService.ListWebAuthnCredentials",
} as const;
export type XAmzTargetListWebAuthnCredentials =
  | (typeof XAmzTargetListWebAuthnCredentials)[keyof typeof XAmzTargetListWebAuthnCredentials]
  | (string & {});

export const xAmzTargetListWebAuthnCredentialsSchema: EnumSchema<XAmzTargetListWebAuthnCredentials> =
  s.enumOf<XAmzTargetListWebAuthnCredentials>(XAmzTargetListWebAuthnCredentials);
