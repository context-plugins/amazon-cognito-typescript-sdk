import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUnlinkDeveloperIdentity = {
  AwsCognitoIdentityServiceUnlinkDeveloperIdentity: "AWSCognitoIdentityService.UnlinkDeveloperIdentity",
} as const;
export type XAmzTargetUnlinkDeveloperIdentity =
  | (typeof XAmzTargetUnlinkDeveloperIdentity)[keyof typeof XAmzTargetUnlinkDeveloperIdentity]
  | (string & {});

export const xAmzTargetUnlinkDeveloperIdentitySchema: EnumSchema<XAmzTargetUnlinkDeveloperIdentity> =
  s.enumOf<XAmzTargetUnlinkDeveloperIdentity>(XAmzTargetUnlinkDeveloperIdentity);
