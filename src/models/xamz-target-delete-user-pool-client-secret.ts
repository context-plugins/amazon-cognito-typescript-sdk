import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteUserPoolClientSecret = {
  AwsCognitoIdentityProviderServiceDeleteUserPoolClientSecret:
    "AWSCognitoIdentityProviderService.DeleteUserPoolClientSecret",
} as const;
export type XAmzTargetDeleteUserPoolClientSecret =
  | (typeof XAmzTargetDeleteUserPoolClientSecret)[keyof typeof XAmzTargetDeleteUserPoolClientSecret]
  | (string & {});

export const xAmzTargetDeleteUserPoolClientSecretSchema: EnumSchema<XAmzTargetDeleteUserPoolClientSecret> =
  s.enumOf<XAmzTargetDeleteUserPoolClientSecret>(XAmzTargetDeleteUserPoolClientSecret);
