import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCredentialsForIdentity = {
  AwsCognitoIdentityServiceGetCredentialsForIdentity: "AWSCognitoIdentityService.GetCredentialsForIdentity",
} as const;
export type XAmzTargetGetCredentialsForIdentity =
  | (typeof XAmzTargetGetCredentialsForIdentity)[keyof typeof XAmzTargetGetCredentialsForIdentity]
  | (string & {});

export const xAmzTargetGetCredentialsForIdentitySchema: EnumSchema<XAmzTargetGetCredentialsForIdentity> =
  s.enumOf<XAmzTargetGetCredentialsForIdentity>(XAmzTargetGetCredentialsForIdentity);
