import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateUserPoolDomain = {
  AwsCognitoIdentityProviderServiceUpdateUserPoolDomain:
    "AWSCognitoIdentityProviderService.UpdateUserPoolDomain",
} as const;
export type XAmzTargetUpdateUserPoolDomain =
  | (typeof XAmzTargetUpdateUserPoolDomain)[keyof typeof XAmzTargetUpdateUserPoolDomain]
  | (string & {});

export const xAmzTargetUpdateUserPoolDomainSchema: EnumSchema<XAmzTargetUpdateUserPoolDomain> =
  s.enumOf<XAmzTargetUpdateUserPoolDomain>(XAmzTargetUpdateUserPoolDomain);
