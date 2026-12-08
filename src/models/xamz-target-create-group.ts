import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateGroup = {
  AwsCognitoIdentityProviderServiceCreateGroup: "AWSCognitoIdentityProviderService.CreateGroup",
} as const;
export type XAmzTargetCreateGroup =
  | (typeof XAmzTargetCreateGroup)[keyof typeof XAmzTargetCreateGroup]
  | (string & {});

export const xAmzTargetCreateGroupSchema: EnumSchema<XAmzTargetCreateGroup> =
  s.enumOf<XAmzTargetCreateGroup>(XAmzTargetCreateGroup);
