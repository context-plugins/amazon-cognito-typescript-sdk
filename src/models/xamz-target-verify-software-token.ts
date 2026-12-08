import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetVerifySoftwareToken = {
  AwsCognitoIdentityProviderServiceVerifySoftwareToken:
    "AWSCognitoIdentityProviderService.VerifySoftwareToken",
} as const;
export type XAmzTargetVerifySoftwareToken =
  | (typeof XAmzTargetVerifySoftwareToken)[keyof typeof XAmzTargetVerifySoftwareToken]
  | (string & {});

export const xAmzTargetVerifySoftwareTokenSchema: EnumSchema<XAmzTargetVerifySoftwareToken> =
  s.enumOf<XAmzTargetVerifySoftwareToken>(XAmzTargetVerifySoftwareToken);
