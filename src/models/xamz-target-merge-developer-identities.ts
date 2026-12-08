import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetMergeDeveloperIdentities = {
  AwsCognitoIdentityServiceMergeDeveloperIdentities: "AWSCognitoIdentityService.MergeDeveloperIdentities",
} as const;
export type XAmzTargetMergeDeveloperIdentities =
  | (typeof XAmzTargetMergeDeveloperIdentities)[keyof typeof XAmzTargetMergeDeveloperIdentities]
  | (string & {});

export const xAmzTargetMergeDeveloperIdentitiesSchema: EnumSchema<XAmzTargetMergeDeveloperIdentities> =
  s.enumOf<XAmzTargetMergeDeveloperIdentities>(XAmzTargetMergeDeveloperIdentities);
