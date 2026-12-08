import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetIdentityProviderByIdentifier = {
  AwsCognitoIdentityProviderServiceGetIdentityProviderByIdentifier:
    "AWSCognitoIdentityProviderService.GetIdentityProviderByIdentifier",
} as const;
export type XAmzTargetGetIdentityProviderByIdentifier =
  | (typeof XAmzTargetGetIdentityProviderByIdentifier)[keyof typeof XAmzTargetGetIdentityProviderByIdentifier]
  | (string & {});

export const xAmzTargetGetIdentityProviderByIdentifierSchema: EnumSchema<XAmzTargetGetIdentityProviderByIdentifier> =
  s.enumOf<XAmzTargetGetIdentityProviderByIdentifier>(XAmzTargetGetIdentityProviderByIdentifier);
