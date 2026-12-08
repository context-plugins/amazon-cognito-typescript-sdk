import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetUserPoolMfaConfig = {
  AwsCognitoIdentityProviderServiceSetUserPoolMfaConfig:
    "AWSCognitoIdentityProviderService.SetUserPoolMfaConfig",
} as const;
export type XAmzTargetSetUserPoolMfaConfig =
  | (typeof XAmzTargetSetUserPoolMfaConfig)[keyof typeof XAmzTargetSetUserPoolMfaConfig]
  | (string & {});

export const xAmzTargetSetUserPoolMfaConfigSchema: EnumSchema<XAmzTargetSetUserPoolMfaConfig> =
  s.enumOf<XAmzTargetSetUserPoolMfaConfig>(XAmzTargetSetUserPoolMfaConfig);
