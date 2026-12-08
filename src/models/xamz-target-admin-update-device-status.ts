import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminUpdateDeviceStatus = {
  AwsCognitoIdentityProviderServiceAdminUpdateDeviceStatus:
    "AWSCognitoIdentityProviderService.AdminUpdateDeviceStatus",
} as const;
export type XAmzTargetAdminUpdateDeviceStatus =
  | (typeof XAmzTargetAdminUpdateDeviceStatus)[keyof typeof XAmzTargetAdminUpdateDeviceStatus]
  | (string & {});

export const xAmzTargetAdminUpdateDeviceStatusSchema: EnumSchema<XAmzTargetAdminUpdateDeviceStatus> =
  s.enumOf<XAmzTargetAdminUpdateDeviceStatus>(XAmzTargetAdminUpdateDeviceStatus);
