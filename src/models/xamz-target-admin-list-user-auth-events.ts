import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminListUserAuthEvents = {
  AwsCognitoIdentityProviderServiceAdminListUserAuthEvents:
    "AWSCognitoIdentityProviderService.AdminListUserAuthEvents",
} as const;
export type XAmzTargetAdminListUserAuthEvents =
  | (typeof XAmzTargetAdminListUserAuthEvents)[keyof typeof XAmzTargetAdminListUserAuthEvents]
  | (string & {});

export const xAmzTargetAdminListUserAuthEventsSchema: EnumSchema<XAmzTargetAdminListUserAuthEvents> =
  s.enumOf<XAmzTargetAdminListUserAuthEvents>(XAmzTargetAdminListUserAuthEvents);
