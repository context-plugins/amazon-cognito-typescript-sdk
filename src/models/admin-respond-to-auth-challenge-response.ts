import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationResultTypeSchema,
  type AuthenticationResultType,
} from "./authentication-result-type.js";
import { availableChallengeSchema, type AvailableChallenge } from "./available-challenge.js";
import {
  challengeNameVariantPivvzhSchema,
  type ChallengeNameVariantPivvzh,
} from "./challenge-name-variant-pivvzh.js";

export type AdminRespondToAuthChallengeResponse = {
  /**
   * The name of the next challenge that you must respond to. Possible challenges include the
   * following: All of the following challenges require USERNAME and, when the app client has a
   * client secret, SECRET_HASH in the parameters. Include a DEVICE_KEY for device authentication.
   * WEB_AUTHN: Respond to the challenge with the results of a successful authentication with a
   * WebAuthn authenticator, or passkey, as CREDENTIAL. Examples of WebAuthn authenticators include
   * biometric devices and security keys. PASSWORD: Respond with the user's password as PASSWORD.
   * PASSWORD_SRP: Respond with the initial SRP secr
   */
  challengeName?: ChallengeNameVariantPivvzh;
  /**
   * The session identifier that maintains the state of authentication requests and challenge
   * responses. If an AdminInitiateAuth or AdminRespondToAuthChallenge API request results in a
   * determination that your application must pass another challenge, Amazon Cognito returns a
   * session with other challenge parameters. Send this session identifier, unmodified, to the next
   * AdminRespondToAuthChallenge request.
   */
  session?: string;
  /** The parameters that define your response to the next challenge. */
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

export const adminRespondToAuthChallengeResponseSchema: Schema<AdminRespondToAuthChallengeResponse> =
  s.object<AdminRespondToAuthChallengeResponse>(
    {
      challengeName: s.optional(s.lazy(() => challengeNameVariantPivvzhSchema)),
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
