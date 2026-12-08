import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRevokeUserSession = {
  AwsCognitoIdentityProviderServiceRevokeUserSession: "AWSCognitoIdentityProviderService.RevokeUserSession",
} as const;
export type XAmzTargetRevokeUserSession =
  | (typeof XAmzTargetRevokeUserSession)[keyof typeof XAmzTargetRevokeUserSession]
  | (string & {});

export const xAmzTargetRevokeUserSessionSchema: EnumSchema<XAmzTargetRevokeUserSession> =
  s.enumOf<XAmzTargetRevokeUserSession>(XAmzTargetRevokeUserSession);
