import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetForgetDevice = {
  AwsCognitoIdentityProviderServiceForgetDevice: "AWSCognitoIdentityProviderService.ForgetDevice",
} as const;
export type XAmzTargetForgetDevice =
  | (typeof XAmzTargetForgetDevice)[keyof typeof XAmzTargetForgetDevice]
  | (string & {});

export const xAmzTargetForgetDeviceSchema: EnumSchema<XAmzTargetForgetDevice> =
  s.enumOf<XAmzTargetForgetDevice>(XAmzTargetForgetDevice);
