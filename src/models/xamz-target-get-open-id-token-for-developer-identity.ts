import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOpenIdTokenForDeveloperIdentity = {
  AwsCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentity:
    "AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity",
} as const;
export type XAmzTargetGetOpenIdTokenForDeveloperIdentity =
  | (typeof XAmzTargetGetOpenIdTokenForDeveloperIdentity)[keyof typeof XAmzTargetGetOpenIdTokenForDeveloperIdentity]
  | (string & {});

export const xAmzTargetGetOpenIdTokenForDeveloperIdentitySchema: EnumSchema<XAmzTargetGetOpenIdTokenForDeveloperIdentity> =
  s.enumOf<XAmzTargetGetOpenIdTokenForDeveloperIdentity>(XAmzTargetGetOpenIdTokenForDeveloperIdentity);
