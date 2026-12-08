import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminListDevices = {
  AwsCognitoIdentityProviderServiceAdminListDevices: "AWSCognitoIdentityProviderService.AdminListDevices",
} as const;
export type XAmzTargetAdminListDevices =
  | (typeof XAmzTargetAdminListDevices)[keyof typeof XAmzTargetAdminListDevices]
  | (string & {});

export const xAmzTargetAdminListDevicesSchema: EnumSchema<XAmzTargetAdminListDevices> =
  s.enumOf<XAmzTargetAdminListDevices>(XAmzTargetAdminListDevices);
