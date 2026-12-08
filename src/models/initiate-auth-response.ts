import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationResultTypeSchema,
  type AuthenticationResultType,
} from "./authentication-result-type.js";
import { availableChallengeSchema, type AvailableChallenge } from "./available-challenge.js";
import {
  challengeNameInitiateAuthResponseSchema,
  type ChallengeNameInitiateAuthResponse,
} from "./challenge-name-initiate-auth-response.js";

export type InitiateAuthResponse = {
  /**
   * The name of an additional authentication challenge that you must respond to. Possible
   * challenges include the following: All of the following challenges require USERNAME and, when
   * the app client has a client secret, SECRET_HASH in the parameters. Include a DEVICE_KEY for
   * device authentication. WEB_AUTHN: Respond to the challenge with the results of a successful
   * authentication with a WebAuthn authenticator, or passkey, as CREDENTIAL. Examples of WebAuthn
   * authenticators include biometric devices and security keys. PASSWORD: Respond with the user's
   * password as PASSWORD. PASSWORD_SRP: Respond with
   */
  challengeName?: ChallengeNameInitiateAuthResponse;
  /**
   * The session identifier that links a challenge response to the initial authentication request.
   * If the user must pass another challenge, Amazon Cognito returns a session ID and challenge
   * parameters.
   */
  session?: string;
  /**
   * The required parameters of the ChallengeName challenge. All challenges require USERNAME. They
   * also require SECRET_HASH if your app client has a client secret.
   */
  challengeParameters?: Record<string, string>;
  authenticationResult?: AuthenticationResultType;
  /**
   * This response parameter lists the available authentication challenges that users can select
   * from in choice-based authentication. For example, they might be able to choose between passkey
   * authentication, a one-time password from an SMS message, and a traditional password.
   */
  availableChallenges?: AvailableChallenge[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const initiateAuthResponseSchema: Schema<InitiateAuthResponse> = s.object<InitiateAuthResponse>(
  {
    challengeName: s.optional(s.lazy(() => challengeNameInitiateAuthResponseSchema)),
    session: s.optional(s.string()),
    challengeParameters: s.optional(s.record(s.string(), s.string())),
    authenticationResult: s.optional(s.lazy(() => authenticationResultTypeSchema)),
    availableChallenges: s.optional(s.array(s.lazy(() => availableChallengeSchema))),
    _keysMap: {
      challengeName: "ChallengeName",
      session: "Session",
      challengeParameters: "ChallengeParameters",
      authenticationResult: "AuthenticationResult",
      availableChallenges: "AvailableChallenges",
    },
  },
  { additionalProperties: s.json() },
);
