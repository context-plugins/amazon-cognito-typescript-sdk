import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRespondToAuthChallenge = {
  AwsCognitoIdentityProviderServiceRespondToAuthChallenge:
    "AWSCognitoIdentityProviderService.RespondToAuthChallenge",
} as const;
export type XAmzTargetRespondToAuthChallenge =
  | (typeof XAmzTargetRespondToAuthChallenge)[keyof typeof XAmzTargetRespondToAuthChallenge]
  | (string & {});

export const xAmzTargetRespondToAuthChallengeSchema: EnumSchema<XAmzTargetRespondToAuthChallenge> =
  s.enumOf<XAmzTargetRespondToAuthChallenge>(XAmzTargetRespondToAuthChallenge);
