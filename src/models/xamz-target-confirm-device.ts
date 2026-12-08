import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConfirmDevice = {
  AwsCognitoIdentityProviderServiceConfirmDevice: "AWSCognitoIdentityProviderService.ConfirmDevice",
} as const;
export type XAmzTargetConfirmDevice =
  | (typeof XAmzTargetConfirmDevice)[keyof typeof XAmzTargetConfirmDevice]
  | (string & {});

export const xAmzTargetConfirmDeviceSchema: EnumSchema<XAmzTargetConfirmDevice> =
  s.enumOf<XAmzTargetConfirmDevice>(XAmzTargetConfirmDevice);
