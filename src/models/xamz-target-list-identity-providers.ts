import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIdentityProviders = {
  AwsCognitoIdentityProviderServiceListIdentityProviders:
    "AWSCognitoIdentityProviderService.ListIdentityProviders",
} as const;
export type XAmzTargetListIdentityProviders =
  | (typeof XAmzTargetListIdentityProviders)[keyof typeof XAmzTargetListIdentityProviders]
  | (string & {});

export const xAmzTargetListIdentityProvidersSchema: EnumSchema<XAmzTargetListIdentityProviders> =
  s.enumOf<XAmzTargetListIdentityProviders>(XAmzTargetListIdentityProviders);
