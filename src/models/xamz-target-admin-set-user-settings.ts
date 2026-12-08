import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminSetUserSettings = {
  AwsCognitoIdentityProviderServiceAdminSetUserSettings:
    "AWSCognitoIdentityProviderService.AdminSetUserSettings",
} as const;
export type XAmzTargetAdminSetUserSettings =
  | (typeof XAmzTargetAdminSetUserSettings)[keyof typeof XAmzTargetAdminSetUserSettings]
  | (string & {});

export const xAmzTargetAdminSetUserSettingsSchema: EnumSchema<XAmzTargetAdminSetUserSettings> =
  s.enumOf<XAmzTargetAdminSetUserSettings>(XAmzTargetAdminSetUserSettings);
