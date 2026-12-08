import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateUserPoolDomain = {
  AwsCognitoIdentityProviderServiceCreateUserPoolDomain:
    "AWSCognitoIdentityProviderService.CreateUserPoolDomain",
} as const;
export type XAmzTargetCreateUserPoolDomain =
  | (typeof XAmzTargetCreateUserPoolDomain)[keyof typeof XAmzTargetCreateUserPoolDomain]
  | (string & {});

export const xAmzTargetCreateUserPoolDomainSchema: EnumSchema<XAmzTargetCreateUserPoolDomain> =
  s.enumOf<XAmzTargetCreateUserPoolDomain>(XAmzTargetCreateUserPoolDomain);
