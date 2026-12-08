import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDeviceStatus = {
  AwsCognitoIdentityProviderServiceUpdateDeviceStatus: "AWSCognitoIdentityProviderService.UpdateDeviceStatus",
} as const;
export type XAmzTargetUpdateDeviceStatus =
  | (typeof XAmzTargetUpdateDeviceStatus)[keyof typeof XAmzTargetUpdateDeviceStatus]
  | (string & {});

export const xAmzTargetUpdateDeviceStatusSchema: EnumSchema<XAmzTargetUpdateDeviceStatus> =
  s.enumOf<XAmzTargetUpdateDeviceStatus>(XAmzTargetUpdateDeviceStatus);
