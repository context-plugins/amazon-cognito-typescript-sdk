import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetLookupDeveloperIdentity = {
  AwsCognitoIdentityServiceLookupDeveloperIdentity: "AWSCognitoIdentityService.LookupDeveloperIdentity",
} as const;
export type XAmzTargetLookupDeveloperIdentity =
  | (typeof XAmzTargetLookupDeveloperIdentity)[keyof typeof XAmzTargetLookupDeveloperIdentity]
  | (string & {});

export const xAmzTargetLookupDeveloperIdentitySchema: EnumSchema<XAmzTargetLookupDeveloperIdentity> =
  s.enumOf<XAmzTargetLookupDeveloperIdentity>(XAmzTargetLookupDeveloperIdentity);
