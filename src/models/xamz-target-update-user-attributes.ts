import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateUserAttributes = {
  AwsCognitoIdentityProviderServiceUpdateUserAttributes:
    "AWSCognitoIdentityProviderService.UpdateUserAttributes",
} as const;
export type XAmzTargetUpdateUserAttributes =
  | (typeof XAmzTargetUpdateUserAttributes)[keyof typeof XAmzTargetUpdateUserAttributes]
  | (string & {});

export const xAmzTargetUpdateUserAttributesSchema: EnumSchema<XAmzTargetUpdateUserAttributes> =
  s.enumOf<XAmzTargetUpdateUserAttributes>(XAmzTargetUpdateUserAttributes);
