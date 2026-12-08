import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateUserPoolClient = {
  AwsCognitoIdentityProviderServiceUpdateUserPoolClient:
    "AWSCognitoIdentityProviderService.UpdateUserPoolClient",
} as const;
export type XAmzTargetUpdateUserPoolClient =
  | (typeof XAmzTargetUpdateUserPoolClient)[keyof typeof XAmzTargetUpdateUserPoolClient]
  | (string & {});

export const xAmzTargetUpdateUserPoolClientSchema: EnumSchema<XAmzTargetUpdateUserPoolClient> =
  s.enumOf<XAmzTargetUpdateUserPoolClient>(XAmzTargetUpdateUserPoolClient);
