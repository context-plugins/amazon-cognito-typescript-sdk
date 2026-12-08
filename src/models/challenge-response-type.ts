import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  challengeNameChallengeResponseTypeSchema,
  type ChallengeNameChallengeResponseType,
} from "./challenge-name-challenge-response-type.js";
import { challengeResponseSchema, type ChallengeResponse } from "./challenge-response.js";

export type ChallengeResponseType = {
  /**
   * The type of challenge that your previous authentication request returned in the parameter
   * ChallengeName, for example SMS_MFA.
   */
  challengeName?: ChallengeNameChallengeResponseType;
  /** The set of key-value pairs that provides a response to the requested challenge. */
  challengeResponse?: ChallengeResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const challengeResponseTypeSchema: Schema<ChallengeResponseType> = s.object<ChallengeResponseType>(
  {
    challengeName: s.optional(s.lazy(() => challengeNameChallengeResponseTypeSchema)),
    challengeResponse: s.optional(s.lazy(() => challengeResponseSchema)),
    _keysMap: {
      challengeName: "ChallengeName",
      challengeResponse: "ChallengeResponse",
    },
  },
  { additionalProperties: s.json() },
);
