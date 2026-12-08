import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminListUserSessions = {
  AwsCognitoIdentityProviderServiceAdminListUserSessions:
    "AWSCognitoIdentityProviderService.AdminListUserSessions",
} as const;
export type XAmzTargetAdminListUserSessions =
  | (typeof XAmzTargetAdminListUserSessions)[keyof typeof XAmzTargetAdminListUserSessions]
  | (string & {});

export const xAmzTargetAdminListUserSessionsSchema: EnumSchema<XAmzTargetAdminListUserSessions> =
  s.enumOf<XAmzTargetAdminListUserSessions>(XAmzTargetAdminListUserSessions);
