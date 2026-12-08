import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUserPoolMfaConfig = {
  AwsCognitoIdentityProviderServiceGetUserPoolMfaConfig:
    "AWSCognitoIdentityProviderService.GetUserPoolMfaConfig",
} as const;
export type XAmzTargetGetUserPoolMfaConfig =
  | (typeof XAmzTargetGetUserPoolMfaConfig)[keyof typeof XAmzTargetGetUserPoolMfaConfig]
  | (string & {});

export const xAmzTargetGetUserPoolMfaConfigSchema: EnumSchema<XAmzTargetGetUserPoolMfaConfig> =
  s.enumOf<XAmzTargetGetUserPoolMfaConfig>(XAmzTargetGetUserPoolMfaConfig);
