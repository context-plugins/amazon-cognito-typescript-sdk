import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteIdentities = {
  AwsCognitoIdentityServiceDeleteIdentities: "AWSCognitoIdentityService.DeleteIdentities",
} as const;
export type XAmzTargetDeleteIdentities =
  | (typeof XAmzTargetDeleteIdentities)[keyof typeof XAmzTargetDeleteIdentities]
  | (string & {});

export const xAmzTargetDeleteIdentitiesSchema: EnumSchema<XAmzTargetDeleteIdentities> =
  s.enumOf<XAmzTargetDeleteIdentities>(XAmzTargetDeleteIdentities);
