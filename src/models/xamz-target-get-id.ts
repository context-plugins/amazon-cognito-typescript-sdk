import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetId = {
  AwsCognitoIdentityServiceGetId: "AWSCognitoIdentityService.GetId",
} as const;
export type XAmzTargetGetId = (typeof XAmzTargetGetId)[keyof typeof XAmzTargetGetId] | (string & {});

export const xAmzTargetGetIdSchema: EnumSchema<XAmzTargetGetId> = s.enumOf<XAmzTargetGetId>(XAmzTargetGetId);
