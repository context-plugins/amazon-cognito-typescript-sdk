import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetProvisionedLimit = {
  AwsCognitoIdentityProviderServiceGetProvisionedLimit:
    "AWSCognitoIdentityProviderService.GetProvisionedLimit",
} as const;
export type XAmzTargetGetProvisionedLimit =
  | (typeof XAmzTargetGetProvisionedLimit)[keyof typeof XAmzTargetGetProvisionedLimit]
  | (string & {});

export const xAmzTargetGetProvisionedLimitSchema: EnumSchema<XAmzTargetGetProvisionedLimit> =
  s.enumOf<XAmzTargetGetProvisionedLimit>(XAmzTargetGetProvisionedLimit);
