import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAdminRespondToAuthChallenge = {
  AwsCognitoIdentityProviderServiceAdminRespondToAuthChallenge:
    "AWSCognitoIdentityProviderService.AdminRespondToAuthChallenge",
} as const;
export type XAmzTargetAdminRespondToAuthChallenge =
  | (typeof XAmzTargetAdminRespondToAuthChallenge)[keyof typeof XAmzTargetAdminRespondToAuthChallenge]
  | (string & {});

export const xAmzTargetAdminRespondToAuthChallengeSchema: EnumSchema<XAmzTargetAdminRespondToAuthChallenge> =
  s.enumOf<XAmzTargetAdminRespondToAuthChallenge>(XAmzTargetAdminRespondToAuthChallenge);
