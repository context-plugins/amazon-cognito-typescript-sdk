import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteUserPoolClient = {
  AwsCognitoIdentityProviderServiceDeleteUserPoolClient:
    "AWSCognitoIdentityProviderService.DeleteUserPoolClient",
} as const;
export type XAmzTargetDeleteUserPoolClient =
  | (typeof XAmzTargetDeleteUserPoolClient)[keyof typeof XAmzTargetDeleteUserPoolClient]
  | (string & {});

export const xAmzTargetDeleteUserPoolClientSchema: EnumSchema<XAmzTargetDeleteUserPoolClient> =
  s.enumOf<XAmzTargetDeleteUserPoolClient>(XAmzTargetDeleteUserPoolClient);
