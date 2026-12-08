import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDevice = {
  AwsCognitoIdentityProviderServiceGetDevice: "AWSCognitoIdentityProviderService.GetDevice",
} as const;
export type XAmzTargetGetDevice =
  | (typeof XAmzTargetGetDevice)[keyof typeof XAmzTargetGetDevice]
  | (string & {});

export const xAmzTargetGetDeviceSchema: EnumSchema<XAmzTargetGetDevice> =
  s.enumOf<XAmzTargetGetDevice>(XAmzTargetGetDevice);
