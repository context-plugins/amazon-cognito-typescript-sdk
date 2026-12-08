import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of challenge that your previous authentication request returned in the parameter
 * ChallengeName, for example SMS_MFA.
 */
export const ChallengeNameChallengeResponseType = {
  Password: "Password",
  Mfa: "Mfa",
} as const;
export type ChallengeNameChallengeResponseType =
  | (typeof ChallengeNameChallengeResponseType)[keyof typeof ChallengeNameChallengeResponseType]
  | (string & {});

export const challengeNameChallengeResponseTypeSchema: EnumSchema<ChallengeNameChallengeResponseType> =
  s.enumOf<ChallengeNameChallengeResponseType>(ChallengeNameChallengeResponseType);
