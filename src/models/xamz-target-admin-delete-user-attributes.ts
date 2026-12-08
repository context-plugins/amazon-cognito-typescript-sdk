import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminDeleteUserAttributes = {
  AwsCognitoIdentityProviderServiceAdminDeleteUserAttributes:
    "AWSCognitoIdentityProviderService.AdminDeleteUserAttributes",
} as const;
export type XAmzTargetAdminDeleteUserAttributes =
  | (typeof XAmzTargetAdminDeleteUserAttributes)[keyof typeof XAmzTargetAdminDeleteUserAttributes]
  | (string & {});

export const xAmzTargetAdminDeleteUserAttributesSchema: EnumSchema<XAmzTargetAdminDeleteUserAttributes> =
  s.enumOf<XAmzTargetAdminDeleteUserAttributes>(XAmzTargetAdminDeleteUserAttributes);
