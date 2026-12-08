import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateUserPool = {
  AwsCognitoIdentityProviderServiceUpdateUserPool: "AWSCognitoIdentityProviderService.UpdateUserPool",
} as const;
export type XAmzTargetUpdateUserPool =
  | (typeof XAmzTargetUpdateUserPool)[keyof typeof XAmzTargetUpdateUserPool]
  | (string & {});

export const xAmzTargetUpdateUserPoolSchema: EnumSchema<XAmzTargetUpdateUserPool> =
  s.enumOf<XAmzTargetUpdateUserPool>(XAmzTargetUpdateUserPool);
