import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminDisableProviderForUser = {
  AwsCognitoIdentityProviderServiceAdminDisableProviderForUser:
    "AWSCognitoIdentityProviderService.AdminDisableProviderForUser",
} as const;
export type XAmzTargetAdminDisableProviderForUser =
  | (typeof XAmzTargetAdminDisableProviderForUser)[keyof typeof XAmzTargetAdminDisableProviderForUser]
  | (string & {});

export const xAmzTargetAdminDisableProviderForUserSchema: EnumSchema<XAmzTargetAdminDisableProviderForUser> =
  s.enumOf<XAmzTargetAdminDisableProviderForUser>(XAmzTargetAdminDisableProviderForUser);
