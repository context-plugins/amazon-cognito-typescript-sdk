import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateProvisionedLimit = {
  AwsCognitoIdentityProviderServiceUpdateProvisionedLimit:
    "AWSCognitoIdentityProviderService.UpdateProvisionedLimit",
} as const;
export type XAmzTargetUpdateProvisionedLimit =
  | (typeof XAmzTargetUpdateProvisionedLimit)[keyof typeof XAmzTargetUpdateProvisionedLimit]
  | (string & {});

export const xAmzTargetUpdateProvisionedLimitSchema: EnumSchema<XAmzTargetUpdateProvisionedLimit> =
  s.enumOf<XAmzTargetUpdateProvisionedLimit>(XAmzTargetUpdateProvisionedLimit);
