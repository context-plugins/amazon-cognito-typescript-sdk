import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminUpdateUserAttributes = {
  AwsCognitoIdentityProviderServiceAdminUpdateUserAttributes:
    "AWSCognitoIdentityProviderService.AdminUpdateUserAttributes",
} as const;
export type XAmzTargetAdminUpdateUserAttributes =
  | (typeof XAmzTargetAdminUpdateUserAttributes)[keyof typeof XAmzTargetAdminUpdateUserAttributes]
  | (string & {});

export const xAmzTargetAdminUpdateUserAttributesSchema: EnumSchema<XAmzTargetAdminUpdateUserAttributes> =
  s.enumOf<XAmzTargetAdminUpdateUserAttributes>(XAmzTargetAdminUpdateUserAttributes);
