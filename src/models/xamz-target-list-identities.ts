import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIdentities = {
  AwsCognitoIdentityServiceListIdentities: "AWSCognitoIdentityService.ListIdentities",
} as const;
export type XAmzTargetListIdentities =
  | (typeof XAmzTargetListIdentities)[keyof typeof XAmzTargetListIdentities]
  | (string & {});

export const xAmzTargetListIdentitiesSchema: EnumSchema<XAmzTargetListIdentities> =
  s.enumOf<XAmzTargetListIdentities>(XAmzTargetListIdentities);
