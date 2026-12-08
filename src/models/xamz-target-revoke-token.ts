import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRevokeToken = {
  AwsCognitoIdentityProviderServiceRevokeToken: "AWSCognitoIdentityProviderService.RevokeToken",
} as const;
export type XAmzTargetRevokeToken =
  | (typeof XAmzTargetRevokeToken)[keyof typeof XAmzTargetRevokeToken]
  | (string & {});

export const xAmzTargetRevokeTokenSchema: EnumSchema<XAmzTargetRevokeToken> =
  s.enumOf<XAmzTargetRevokeToken>(XAmzTargetRevokeToken);
