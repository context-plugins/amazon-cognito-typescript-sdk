import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateUserPoolClient = {
  AwsCognitoIdentityProviderServiceCreateUserPoolClient:
    "AWSCognitoIdentityProviderService.CreateUserPoolClient",
} as const;
export type XAmzTargetCreateUserPoolClient =
  | (typeof XAmzTargetCreateUserPoolClient)[keyof typeof XAmzTargetCreateUserPoolClient]
  | (string & {});

export const xAmzTargetCreateUserPoolClientSchema: EnumSchema<XAmzTargetCreateUserPoolClient> =
  s.enumOf<XAmzTargetCreateUserPoolClient>(XAmzTargetCreateUserPoolClient);
