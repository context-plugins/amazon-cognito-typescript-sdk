import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListUserSessions = {
  AwsCognitoIdentityProviderServiceListUserSessions: "AWSCognitoIdentityProviderService.ListUserSessions",
} as const;
export type XAmzTargetListUserSessions =
  | (typeof XAmzTargetListUserSessions)[keyof typeof XAmzTargetListUserSessions]
  | (string & {});

export const xAmzTargetListUserSessionsSchema: EnumSchema<XAmzTargetListUserSessions> =
  s.enumOf<XAmzTargetListUserSessions>(XAmzTargetListUserSessions);
