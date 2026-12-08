import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteGroup = {
  AwsCognitoIdentityProviderServiceDeleteGroup: "AWSCognitoIdentityProviderService.DeleteGroup",
} as const;
export type XAmzTargetDeleteGroup =
  | (typeof XAmzTargetDeleteGroup)[keyof typeof XAmzTargetDeleteGroup]
  | (string & {});

export const xAmzTargetDeleteGroupSchema: EnumSchema<XAmzTargetDeleteGroup> =
  s.enumOf<XAmzTargetDeleteGroup>(XAmzTargetDeleteGroup);
