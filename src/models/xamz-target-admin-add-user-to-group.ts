import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminAddUserToGroup = {
  AwsCognitoIdentityProviderServiceAdminAddUserToGroup:
    "AWSCognitoIdentityProviderService.AdminAddUserToGroup",
} as const;
export type XAmzTargetAdminAddUserToGroup =
  | (typeof XAmzTargetAdminAddUserToGroup)[keyof typeof XAmzTargetAdminAddUserToGroup]
  | (string & {});

export const xAmzTargetAdminAddUserToGroupSchema: EnumSchema<XAmzTargetAdminAddUserToGroup> =
  s.enumOf<XAmzTargetAdminAddUserToGroup>(XAmzTargetAdminAddUserToGroup);
