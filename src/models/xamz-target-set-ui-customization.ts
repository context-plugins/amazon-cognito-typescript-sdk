import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetUiCustomization = {
  AwsCognitoIdentityProviderServiceSetUiCustomization: "AWSCognitoIdentityProviderService.SetUICustomization",
} as const;
export type XAmzTargetSetUiCustomization =
  | (typeof XAmzTargetSetUiCustomization)[keyof typeof XAmzTargetSetUiCustomization]
  | (string & {});

export const xAmzTargetSetUiCustomizationSchema: EnumSchema<XAmzTargetSetUiCustomization> =
  s.enumOf<XAmzTargetSetUiCustomization>(XAmzTargetSetUiCustomization);
