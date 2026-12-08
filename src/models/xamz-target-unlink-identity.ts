import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUnlinkIdentity = {
  AwsCognitoIdentityServiceUnlinkIdentity: "AWSCognitoIdentityService.UnlinkIdentity",
} as const;
export type XAmzTargetUnlinkIdentity =
  | (typeof XAmzTargetUnlinkIdentity)[keyof typeof XAmzTargetUnlinkIdentity]
  | (string & {});

export const xAmzTargetUnlinkIdentitySchema: EnumSchema<XAmzTargetUnlinkIdentity> =
  s.enumOf<XAmzTargetUnlinkIdentity>(XAmzTargetUnlinkIdentity);
