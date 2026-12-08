import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGlobalSignOut = {
  AwsCognitoIdentityProviderServiceGlobalSignOut: "AWSCognitoIdentityProviderService.GlobalSignOut",
} as const;
export type XAmzTargetGlobalSignOut =
  | (typeof XAmzTargetGlobalSignOut)[keyof typeof XAmzTargetGlobalSignOut]
  | (string & {});

export const xAmzTargetGlobalSignOutSchema: EnumSchema<XAmzTargetGlobalSignOut> =
  s.enumOf<XAmzTargetGlobalSignOut>(XAmzTargetGlobalSignOut);
