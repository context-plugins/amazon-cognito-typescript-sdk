import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateSoftwareToken = {
  AwsCognitoIdentityProviderServiceAssociateSoftwareToken:
    "AWSCognitoIdentityProviderService.AssociateSoftwareToken",
} as const;
export type XAmzTargetAssociateSoftwareToken =
  | (typeof XAmzTargetAssociateSoftwareToken)[keyof typeof XAmzTargetAssociateSoftwareToken]
  | (string & {});

export const xAmzTargetAssociateSoftwareTokenSchema: EnumSchema<XAmzTargetAssociateSoftwareToken> =
  s.enumOf<XAmzTargetAssociateSoftwareToken>(XAmzTargetAssociateSoftwareToken);
