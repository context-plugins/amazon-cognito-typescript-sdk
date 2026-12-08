import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminCreateUser = {
  AwsCognitoIdentityProviderServiceAdminCreateUser: "AWSCognitoIdentityProviderService.AdminCreateUser",
} as const;
export type XAmzTargetAdminCreateUser =
  | (typeof XAmzTargetAdminCreateUser)[keyof typeof XAmzTargetAdminCreateUser]
  | (string & {});

export const xAmzTargetAdminCreateUserSchema: EnumSchema<XAmzTargetAdminCreateUser> =
  s.enumOf<XAmzTargetAdminCreateUser>(XAmzTargetAdminCreateUser);
