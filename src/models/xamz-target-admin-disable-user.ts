import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminDisableUser = {
  AwsCognitoIdentityProviderServiceAdminDisableUser: "AWSCognitoIdentityProviderService.AdminDisableUser",
} as const;
export type XAmzTargetAdminDisableUser =
  | (typeof XAmzTargetAdminDisableUser)[keyof typeof XAmzTargetAdminDisableUser]
  | (string & {});

export const xAmzTargetAdminDisableUserSchema: EnumSchema<XAmzTargetAdminDisableUser> =
  s.enumOf<XAmzTargetAdminDisableUser>(XAmzTargetAdminDisableUser);
