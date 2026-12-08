import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetPrincipalTagAttributeMap = {
  AwsCognitoIdentityServiceSetPrincipalTagAttributeMap:
    "AWSCognitoIdentityService.SetPrincipalTagAttributeMap",
} as const;
export type XAmzTargetSetPrincipalTagAttributeMap =
  | (typeof XAmzTargetSetPrincipalTagAttributeMap)[keyof typeof XAmzTargetSetPrincipalTagAttributeMap]
  | (string & {});

export const xAmzTargetSetPrincipalTagAttributeMapSchema: EnumSchema<XAmzTargetSetPrincipalTagAttributeMap> =
  s.enumOf<XAmzTargetSetPrincipalTagAttributeMap>(XAmzTargetSetPrincipalTagAttributeMap);
