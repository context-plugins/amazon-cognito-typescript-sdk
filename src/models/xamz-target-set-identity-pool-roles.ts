import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetIdentityPoolRoles = {
  AwsCognitoIdentityServiceSetIdentityPoolRoles: "AWSCognitoIdentityService.SetIdentityPoolRoles",
} as const;
export type XAmzTargetSetIdentityPoolRoles =
  | (typeof XAmzTargetSetIdentityPoolRoles)[keyof typeof XAmzTargetSetIdentityPoolRoles]
  | (string & {});

export const xAmzTargetSetIdentityPoolRolesSchema: EnumSchema<XAmzTargetSetIdentityPoolRoles> =
  s.enumOf<XAmzTargetSetIdentityPoolRoles>(XAmzTargetSetIdentityPoolRoles);
