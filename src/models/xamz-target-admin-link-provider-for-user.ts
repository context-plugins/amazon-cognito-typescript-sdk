import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminLinkProviderForUser = {
  AwsCognitoIdentityProviderServiceAdminLinkProviderForUser:
    "AWSCognitoIdentityProviderService.AdminLinkProviderForUser",
} as const;
export type XAmzTargetAdminLinkProviderForUser =
  | (typeof XAmzTargetAdminLinkProviderForUser)[keyof typeof XAmzTargetAdminLinkProviderForUser]
  | (string & {});

export const xAmzTargetAdminLinkProviderForUserSchema: EnumSchema<XAmzTargetAdminLinkProviderForUser> =
  s.enumOf<XAmzTargetAdminLinkProviderForUser>(XAmzTargetAdminLinkProviderForUser);
