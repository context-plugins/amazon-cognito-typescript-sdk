import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteUser = {
  AwsCognitoIdentityProviderServiceDeleteUser: "AWSCognitoIdentityProviderService.DeleteUser",
} as const;
export type XAmzTargetDeleteUser =
  | (typeof XAmzTargetDeleteUser)[keyof typeof XAmzTargetDeleteUser]
  | (string & {});

export const xAmzTargetDeleteUserSchema: EnumSchema<XAmzTargetDeleteUser> =
  s.enumOf<XAmzTargetDeleteUser>(XAmzTargetDeleteUser);
