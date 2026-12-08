import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateGroup = {
  AwsCognitoIdentityProviderServiceUpdateGroup: "AWSCognitoIdentityProviderService.UpdateGroup",
} as const;
export type XAmzTargetUpdateGroup =
  | (typeof XAmzTargetUpdateGroup)[keyof typeof XAmzTargetUpdateGroup]
  | (string & {});

export const xAmzTargetUpdateGroupSchema: EnumSchema<XAmzTargetUpdateGroup> =
  s.enumOf<XAmzTargetUpdateGroup>(XAmzTargetUpdateGroup);
