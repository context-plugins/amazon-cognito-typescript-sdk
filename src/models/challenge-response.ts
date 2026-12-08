import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The set of key-value pairs that provides a response to the requested challenge. */
export const ChallengeResponse = {
  Success: "Success",
  Failure: "Failure",
} as const;
export type ChallengeResponse = (typeof ChallengeResponse)[keyof typeof ChallengeResponse] | (string & {});

export const challengeResponseSchema: EnumSchema<ChallengeResponse> =
  s.enumOf<ChallengeResponse>(ChallengeResponse);
