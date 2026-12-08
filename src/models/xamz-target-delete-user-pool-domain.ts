import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteUserPoolDomain = {
  AwsCognitoIdentityProviderServiceDeleteUserPoolDomain:
    "AWSCognitoIdentityProviderService.DeleteUserPoolDomain",
} as const;
export type XAmzTargetDeleteUserPoolDomain =
  | (typeof XAmzTargetDeleteUserPoolDomain)[keyof typeof XAmzTargetDeleteUserPoolDomain]
  | (string & {});

export const xAmzTargetDeleteUserPoolDomainSchema: EnumSchema<XAmzTargetDeleteUserPoolDomain> =
  s.enumOf<XAmzTargetDeleteUserPoolDomain>(XAmzTargetDeleteUserPoolDomain);
