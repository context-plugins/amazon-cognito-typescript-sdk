import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetUiCustomization = {
  AwsCognitoIdentityProviderServiceGetUiCustomization: "AWSCognitoIdentityProviderService.GetUICustomization",
} as const;
export type XAmzTargetGetUiCustomization =
  | (typeof XAmzTargetGetUiCustomization)[keyof typeof XAmzTargetGetUiCustomization]
  | (string & {});

export const xAmzTargetGetUiCustomizationSchema: EnumSchema<XAmzTargetGetUiCustomization> =
  s.enumOf<XAmzTargetGetUiCustomization>(XAmzTargetGetUiCustomization);
