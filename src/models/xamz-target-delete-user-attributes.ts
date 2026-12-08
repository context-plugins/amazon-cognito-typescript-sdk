import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteUserAttributes = {
  AwsCognitoIdentityProviderServiceDeleteUserAttributes:
    "AWSCognitoIdentityProviderService.DeleteUserAttributes",
} as const;
export type XAmzTargetDeleteUserAttributes =
  | (typeof XAmzTargetDeleteUserAttributes)[keyof typeof XAmzTargetDeleteUserAttributes]
  | (string & {});

export const xAmzTargetDeleteUserAttributesSchema: EnumSchema<XAmzTargetDeleteUserAttributes> =
  s.enumOf<XAmzTargetDeleteUserAttributes>(XAmzTargetDeleteUserAttributes);
