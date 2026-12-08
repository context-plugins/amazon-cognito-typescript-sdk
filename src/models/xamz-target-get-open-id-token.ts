import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetOpenIdToken = {
  AwsCognitoIdentityServiceGetOpenIdToken: "AWSCognitoIdentityService.GetOpenIdToken",
} as const;
export type XAmzTargetGetOpenIdToken =
  | (typeof XAmzTargetGetOpenIdToken)[keyof typeof XAmzTargetGetOpenIdToken]
  | (string & {});

export const xAmzTargetGetOpenIdTokenSchema: EnumSchema<XAmzTargetGetOpenIdToken> =
  s.enumOf<XAmzTargetGetOpenIdToken>(XAmzTargetGetOpenIdToken);
