import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTokensFromRefreshToken = {
  AwsCognitoIdentityProviderServiceGetTokensFromRefreshToken:
    "AWSCognitoIdentityProviderService.GetTokensFromRefreshToken",
} as const;
export type XAmzTargetGetTokensFromRefreshToken =
  | (typeof XAmzTargetGetTokensFromRefreshToken)[keyof typeof XAmzTargetGetTokensFromRefreshToken]
  | (string & {});

export const xAmzTargetGetTokensFromRefreshTokenSchema: EnumSchema<XAmzTargetGetTokensFromRefreshToken> =
  s.enumOf<XAmzTargetGetTokensFromRefreshToken>(XAmzTargetGetTokensFromRefreshToken);
