import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetIdentityPoolRoles = {
  AwsCognitoIdentityServiceGetIdentityPoolRoles: "AWSCognitoIdentityService.GetIdentityPoolRoles",
} as const;
export type XAmzTargetGetIdentityPoolRoles =
  | (typeof XAmzTargetGetIdentityPoolRoles)[keyof typeof XAmzTargetGetIdentityPoolRoles]
  | (string & {});

export const xAmzTargetGetIdentityPoolRolesSchema: EnumSchema<XAmzTargetGetIdentityPoolRoles> =
  s.enumOf<XAmzTargetGetIdentityPoolRoles>(XAmzTargetGetIdentityPoolRoles);
