import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetClientToken = {
  AwsCognitoIdentityProviderServiceGetClientToken: "AWSCognitoIdentityProviderService.GetClientToken",
} as const;
export type XAmzTargetGetClientToken =
  | (typeof XAmzTargetGetClientToken)[keyof typeof XAmzTargetGetClientToken]
  | (string & {});

export const xAmzTargetGetClientTokenSchema: EnumSchema<XAmzTargetGetClientToken> =
  s.enumOf<XAmzTargetGetClientToken>(XAmzTargetGetClientToken);
