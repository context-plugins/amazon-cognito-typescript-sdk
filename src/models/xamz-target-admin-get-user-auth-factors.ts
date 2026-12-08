import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminGetUserAuthFactors = {
  AwsCognitoIdentityProviderServiceAdminGetUserAuthFactors:
    "AWSCognitoIdentityProviderService.AdminGetUserAuthFactors",
} as const;
export type XAmzTargetAdminGetUserAuthFactors =
  | (typeof XAmzTargetAdminGetUserAuthFactors)[keyof typeof XAmzTargetAdminGetUserAuthFactors]
  | (string & {});

export const xAmzTargetAdminGetUserAuthFactorsSchema: EnumSchema<XAmzTargetAdminGetUserAuthFactors> =
  s.enumOf<XAmzTargetAdminGetUserAuthFactors>(XAmzTargetAdminGetUserAuthFactors);
