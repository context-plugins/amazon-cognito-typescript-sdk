import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminDeleteUser = {
  AwsCognitoIdentityProviderServiceAdminDeleteUser: "AWSCognitoIdentityProviderService.AdminDeleteUser",
} as const;
export type XAmzTargetAdminDeleteUser =
  | (typeof XAmzTargetAdminDeleteUser)[keyof typeof XAmzTargetAdminDeleteUser]
  | (string & {});

export const xAmzTargetAdminDeleteUserSchema: EnumSchema<XAmzTargetAdminDeleteUser> =
  s.enumOf<XAmzTargetAdminDeleteUser>(XAmzTargetAdminDeleteUser);
