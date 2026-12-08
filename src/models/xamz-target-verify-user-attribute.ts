import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetVerifyUserAttribute = {
  AwsCognitoIdentityProviderServiceVerifyUserAttribute:
    "AWSCognitoIdentityProviderService.VerifyUserAttribute",
} as const;
export type XAmzTargetVerifyUserAttribute =
  | (typeof XAmzTargetVerifyUserAttribute)[keyof typeof XAmzTargetVerifyUserAttribute]
  | (string & {});

export const xAmzTargetVerifyUserAttributeSchema: EnumSchema<XAmzTargetVerifyUserAttribute> =
  s.enumOf<XAmzTargetVerifyUserAttribute>(XAmzTargetVerifyUserAttribute);
