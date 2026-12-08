import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminRevokeUserSession = {
  AwsCognitoIdentityProviderServiceAdminRevokeUserSession:
    "AWSCognitoIdentityProviderService.AdminRevokeUserSession",
} as const;
export type XAmzTargetAdminRevokeUserSession =
  | (typeof XAmzTargetAdminRevokeUserSession)[keyof typeof XAmzTargetAdminRevokeUserSession]
  | (string & {});

export const xAmzTargetAdminRevokeUserSessionSchema: EnumSchema<XAmzTargetAdminRevokeUserSession> =
  s.enumOf<XAmzTargetAdminRevokeUserSession>(XAmzTargetAdminRevokeUserSession);
