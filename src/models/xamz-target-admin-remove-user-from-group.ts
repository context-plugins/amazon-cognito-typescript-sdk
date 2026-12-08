import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminRemoveUserFromGroup = {
  AwsCognitoIdentityProviderServiceAdminRemoveUserFromGroup:
    "AWSCognitoIdentityProviderService.AdminRemoveUserFromGroup",
} as const;
export type XAmzTargetAdminRemoveUserFromGroup =
  | (typeof XAmzTargetAdminRemoveUserFromGroup)[keyof typeof XAmzTargetAdminRemoveUserFromGroup]
  | (string & {});

export const xAmzTargetAdminRemoveUserFromGroupSchema: EnumSchema<XAmzTargetAdminRemoveUserFromGroup> =
  s.enumOf<XAmzTargetAdminRemoveUserFromGroup>(XAmzTargetAdminRemoveUserFromGroup);
