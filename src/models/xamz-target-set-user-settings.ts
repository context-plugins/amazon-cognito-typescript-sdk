import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetUserSettings = {
  AwsCognitoIdentityProviderServiceSetUserSettings: "AWSCognitoIdentityProviderService.SetUserSettings",
} as const;
export type XAmzTargetSetUserSettings =
  | (typeof XAmzTargetSetUserSettings)[keyof typeof XAmzTargetSetUserSettings]
  | (string & {});

export const xAmzTargetSetUserSettingsSchema: EnumSchema<XAmzTargetSetUserSettings> =
  s.enumOf<XAmzTargetSetUserSettings>(XAmzTargetSetUserSettings);
