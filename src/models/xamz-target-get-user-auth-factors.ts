import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUserAuthFactors = {
  AwsCognitoIdentityProviderServiceGetUserAuthFactors: "AWSCognitoIdentityProviderService.GetUserAuthFactors",
} as const;
export type XAmzTargetGetUserAuthFactors =
  | (typeof XAmzTargetGetUserAuthFactors)[keyof typeof XAmzTargetGetUserAuthFactors]
  | (string & {});

export const xAmzTargetGetUserAuthFactorsSchema: EnumSchema<XAmzTargetGetUserAuthFactors> =
  s.enumOf<XAmzTargetGetUserAuthFactors>(XAmzTargetGetUserAuthFactors);
