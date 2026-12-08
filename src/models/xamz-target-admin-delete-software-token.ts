import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminDeleteSoftwareToken = {
  AwsCognitoIdentityProviderServiceAdminDeleteSoftwareToken:
    "AWSCognitoIdentityProviderService.AdminDeleteSoftwareToken",
} as const;
export type XAmzTargetAdminDeleteSoftwareToken =
  | (typeof XAmzTargetAdminDeleteSoftwareToken)[keyof typeof XAmzTargetAdminDeleteSoftwareToken]
  | (string & {});

export const xAmzTargetAdminDeleteSoftwareTokenSchema: EnumSchema<XAmzTargetAdminDeleteSoftwareToken> =
  s.enumOf<XAmzTargetAdminDeleteSoftwareToken>(XAmzTargetAdminDeleteSoftwareToken);
