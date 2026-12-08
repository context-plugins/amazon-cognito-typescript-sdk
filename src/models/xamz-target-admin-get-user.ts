import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminGetUser = {
  AwsCognitoIdentityProviderServiceAdminGetUser: "AWSCognitoIdentityProviderService.AdminGetUser",
} as const;
export type XAmzTargetAdminGetUser =
  | (typeof XAmzTargetAdminGetUser)[keyof typeof XAmzTargetAdminGetUser]
  | (string & {});

export const xAmzTargetAdminGetUserSchema: EnumSchema<XAmzTargetAdminGetUser> =
  s.enumOf<XAmzTargetAdminGetUser>(XAmzTargetAdminGetUser);
