import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUsersInGroup = {
  AwsCognitoIdentityProviderServiceListUsersInGroup: "AWSCognitoIdentityProviderService.ListUsersInGroup",
} as const;
export type XAmzTargetListUsersInGroup =
  | (typeof XAmzTargetListUsersInGroup)[keyof typeof XAmzTargetListUsersInGroup]
  | (string & {});

export const xAmzTargetListUsersInGroupSchema: EnumSchema<XAmzTargetListUsersInGroup> =
  s.enumOf<XAmzTargetListUsersInGroup>(XAmzTargetListUsersInGroup);
