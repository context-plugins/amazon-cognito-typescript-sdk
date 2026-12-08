import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsMetadataTypeSchema, type AnalyticsMetadataType } from "./analytics-metadata-type.js";
import {
  challengeNameRespondToAuthChallengeRequestSchema,
  type ChallengeNameRespondToAuthChallengeRequest,
} from "./challenge-name-respond-to-auth-challenge-request.js";
import { userContextDataTypeSchema, type UserContextDataType } from "./user-context-data-type.js";

export type RespondToAuthChallengeRequest = {
  /** The ID of the app client where the user is signing in. */
  clientId: string;
  /**
   * The name of the challenge that you are responding to. You can't respond to an ADMIN_NO_SRP_AUTH
   * challenge with this operation. Possible challenges include the following: All of the following
   * challenges require USERNAME and, when the app client has a client secret, SECRET_HASH in the
   * parameters. Include a DEVICE_KEY for device authentication. WEB_AUTHN: Respond to the challenge
   * with the results of a successful authentication with a WebAuthn authenticator, or passkey, as
   * CREDENTIAL. Examples of WebAuthn authenticators include biometric devices and security keys.
   * PASSWORD: Respond with the user's
   */
  challengeName: ChallengeNameRespondToAuthChallengeRequest;
  /**
   * The session identifier that maintains the state of authentication requests and challenge
   * responses. If an AdminInitiateAuth or AdminRespondToAuthChallenge API request results in a
   * determination that your application must pass another challenge, Amazon Cognito returns a
   * session with other challenge parameters. Send this session identifier, unmodified, to the next
   * AdminRespondToAuthChallenge request.
   */
  session?: string;
  /**
   * The responses to the challenge that you received in the previous request. Each challenge has
   * its own required response parameters. The following examples are partial JSON request bodies
   * that highlight challenge-response parameters. You must provide a SECRET_HASH parameter in all
   * challenge responses to an app client that has a client secret. Include a DEVICE_KEY for device
   * authentication. SELECT_CHALLENGE "ChallengeName": "SELECT_CHALLENGE", "ChallengeResponses": {
   * "USERNAME": "[username]", "ANSWER": "[Challenge name]"} Available challenges are PASSWORD,
   * PASSWORD_SRP, EMAIL_OTP, SMS_OTP, and WE
   */
  challengeResponses?: Record<string, string>;
  analyticsMetadata?: AnalyticsMetadataType;
  userContextData?: UserContextDataType;
  /**
   * A map of custom key-value pairs that you can provide as input for any custom workflows that
   * this action triggers. You create custom workflows by assigning Lambda functions to user pool
   * triggers. When Amazon Cognito invokes any of these functions, it passes a JSON payload, which
   * the function receives as input. This payload contains a clientMetadata attribute that provides
   * the data that you assigned to the ClientMetadata parameter in your request. In your function
   * code, you can process the clientMetadata value to enhance your workflow for your specific
   * needs. To review the Lambda trigger types t
   */
  clientMetadata?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const respondToAuthChallengeRequestSchema: Schema<RespondToAuthChallengeRequest> =
  s.object<RespondToAuthChallengeRequest>(
    {
      clientId: s.string(),
      challengeName: challengeNameRespondToAuthChallengeRequestSchema,
      session: s.optional(s.string()),
      challengeResponses: s.optional(s.record(s.string(), s.string())),
      analyticsMetadata: s.optional(s.lazy(() => analyticsMetadataTypeSchema)),
      userContextData: s.optional(s.lazy(() => userContextDataTypeSchema)),
      clientMetadata: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        clientId: "ClientId",
        challengeName: "ChallengeName",
        session: "Session",
        challengeResponses: "ChallengeResponses",
        analyticsMetadata: "AnalyticsMetadata",
        userContextData: "UserContextData",
        clientMetadata: "ClientMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
