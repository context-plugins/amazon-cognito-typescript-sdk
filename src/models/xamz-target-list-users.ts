import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUsers = {
  AwsCognitoIdentityProviderServiceListUsers: "AWSCognitoIdentityProviderService.ListUsers",
} as const;
export type XAmzTargetListUsers =
  | (typeof XAmzTargetListUsers)[keyof typeof XAmzTargetListUsers]
  | (string & {});

export const xAmzTargetListUsersSchema: EnumSchema<XAmzTargetListUsers> =
  s.enumOf<XAmzTargetListUsers>(XAmzTargetListUsers);
