import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminForgetDevice = {
  AwsCognitoIdentityProviderServiceAdminForgetDevice: "AWSCognitoIdentityProviderService.AdminForgetDevice",
} as const;
export type XAmzTargetAdminForgetDevice =
  | (typeof XAmzTargetAdminForgetDevice)[keyof typeof XAmzTargetAdminForgetDevice]
  | (string & {});

export const xAmzTargetAdminForgetDeviceSchema: EnumSchema<XAmzTargetAdminForgetDevice> =
  s.enumOf<XAmzTargetAdminForgetDevice>(XAmzTargetAdminForgetDevice);
