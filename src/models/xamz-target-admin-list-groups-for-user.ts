import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminListGroupsForUser = {
  AwsCognitoIdentityProviderServiceAdminListGroupsForUser:
    "AWSCognitoIdentityProviderService.AdminListGroupsForUser",
} as const;
export type XAmzTargetAdminListGroupsForUser =
  | (typeof XAmzTargetAdminListGroupsForUser)[keyof typeof XAmzTargetAdminListGroupsForUser]
  | (string & {});

export const xAmzTargetAdminListGroupsForUserSchema: EnumSchema<XAmzTargetAdminListGroupsForUser> =
  s.enumOf<XAmzTargetAdminListGroupsForUser>(XAmzTargetAdminListGroupsForUser);
