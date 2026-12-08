import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminEnableUser = {
  AwsCognitoIdentityProviderServiceAdminEnableUser: "AWSCognitoIdentityProviderService.AdminEnableUser",
} as const;
export type XAmzTargetAdminEnableUser =
  | (typeof XAmzTargetAdminEnableUser)[keyof typeof XAmzTargetAdminEnableUser]
  | (string & {});

export const xAmzTargetAdminEnableUserSchema: EnumSchema<XAmzTargetAdminEnableUser> =
  s.enumOf<XAmzTargetAdminEnableUser>(XAmzTargetAdminEnableUser);
