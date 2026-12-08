import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteUserPool = {
  AwsCognitoIdentityProviderServiceDeleteUserPool: "AWSCognitoIdentityProviderService.DeleteUserPool",
} as const;
export type XAmzTargetDeleteUserPool =
  | (typeof XAmzTargetDeleteUserPool)[keyof typeof XAmzTargetDeleteUserPool]
  | (string & {});

export const xAmzTargetDeleteUserPoolSchema: EnumSchema<XAmzTargetDeleteUserPool> =
  s.enumOf<XAmzTargetDeleteUserPool>(XAmzTargetDeleteUserPool);
