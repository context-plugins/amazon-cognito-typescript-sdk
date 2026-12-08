import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminGetDevice = {
  AwsCognitoIdentityProviderServiceAdminGetDevice: "AWSCognitoIdentityProviderService.AdminGetDevice",
} as const;
export type XAmzTargetAdminGetDevice =
  | (typeof XAmzTargetAdminGetDevice)[keyof typeof XAmzTargetAdminGetDevice]
  | (string & {});

export const xAmzTargetAdminGetDeviceSchema: EnumSchema<XAmzTargetAdminGetDevice> =
  s.enumOf<XAmzTargetAdminGetDevice>(XAmzTargetAdminGetDevice);
