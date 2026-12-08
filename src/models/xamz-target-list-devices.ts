import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDevices = {
  AwsCognitoIdentityProviderServiceListDevices: "AWSCognitoIdentityProviderService.ListDevices",
} as const;
export type XAmzTargetListDevices =
  | (typeof XAmzTargetListDevices)[keyof typeof XAmzTargetListDevices]
  | (string & {});

export const xAmzTargetListDevicesSchema: EnumSchema<XAmzTargetListDevices> =
  s.enumOf<XAmzTargetListDevices>(XAmzTargetListDevices);
