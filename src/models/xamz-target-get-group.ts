import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetGroup = {
  AwsCognitoIdentityProviderServiceGetGroup: "AWSCognitoIdentityProviderService.GetGroup",
} as const;
export type XAmzTargetGetGroup = (typeof XAmzTargetGetGroup)[keyof typeof XAmzTargetGetGroup] | (string & {});

export const xAmzTargetGetGroupSchema: EnumSchema<XAmzTargetGetGroup> =
  s.enumOf<XAmzTargetGetGroup>(XAmzTargetGetGroup);
