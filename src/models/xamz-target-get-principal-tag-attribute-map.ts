import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetPrincipalTagAttributeMap = {
  AwsCognitoIdentityServiceGetPrincipalTagAttributeMap:
    "AWSCognitoIdentityService.GetPrincipalTagAttributeMap",
} as const;
export type XAmzTargetGetPrincipalTagAttributeMap =
  | (typeof XAmzTargetGetPrincipalTagAttributeMap)[keyof typeof XAmzTargetGetPrincipalTagAttributeMap]
  | (string & {});

export const xAmzTargetGetPrincipalTagAttributeMapSchema: EnumSchema<XAmzTargetGetPrincipalTagAttributeMap> =
  s.enumOf<XAmzTargetGetPrincipalTagAttributeMap>(XAmzTargetGetPrincipalTagAttributeMap);
