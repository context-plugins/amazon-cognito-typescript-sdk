import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateUserPool = {
  AwsCognitoIdentityProviderServiceCreateUserPool: "AWSCognitoIdentityProviderService.CreateUserPool",
} as const;
export type XAmzTargetCreateUserPool =
  | (typeof XAmzTargetCreateUserPool)[keyof typeof XAmzTargetCreateUserPool]
  | (string & {});

export const xAmzTargetCreateUserPoolSchema: EnumSchema<XAmzTargetCreateUserPool> =
  s.enumOf<XAmzTargetCreateUserPool>(XAmzTargetCreateUserPool);
