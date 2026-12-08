import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsMetadataTypeSchema, type AnalyticsMetadataType } from "./analytics-metadata-type.js";
import {
  challengeNameAdminRespondToAuthChallengeRequestSchema,
  type ChallengeNameAdminRespondToAuthChallengeRequest,
} from "./challenge-name-admin-respond-to-auth-challenge-request.js";
import { contextDataTypeSchema, type ContextDataType } from "./context-data-type.js";

export type AdminRespondToAuthChallengeRequest = {
  /** The ID of the user pool where you want to respond to an authentication challenge. */
  userPoolId: string;
  /** The ID of the app client where you initiated sign-in. */
  clientId: string;
  /**
   * The name of the challenge that you are responding to. Possible challenges include the
   * following: All of the following challenges require USERNAME and, when the app client has a
   * client secret, SECRET_HASH in the parameters. Include a DEVICE_KEY for device authentication.
   * WEB_AUTHN: Respond to the challenge with the results of a successful authentication with a
   * WebAuthn authenticator, or passkey, as CREDENTIAL. Examples of WebAuthn authenticators include
   * biometric devices and security keys. PASSWORD: Respond with the user's password as PASSWORD.
   * PASSWORD_SRP: Respond with the initial SRP secret
   */
  challengeName: ChallengeNameAdminRespondToAuthChallengeRequest;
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
  /**
   * The session identifier that maintains the state of authentication requests and challenge
   * responses. If an AdminInitiateAuth or AdminRespondToAuthChallenge API request results in a
   * determination that your application must pass another challenge, Amazon Cognito returns a
   * session with other challenge parameters. Send this session identifier, unmodified, to the next
   * AdminRespondToAuthChallenge request.
   */
  session?: string;
  analyticsMetadata?: AnalyticsMetadataType;
  contextData?: ContextDataType;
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

export const adminRespondToAuthChallengeRequestSchema: Schema<AdminRespondToAuthChallengeRequest> =
  s.object<AdminRespondToAuthChallengeRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      challengeName: challengeNameAdminRespondToAuthChallengeRequestSchema,
      challengeResponses: s.optional(s.record(s.string(), s.string())),
      session: s.optional(s.string()),
      analyticsMetadata: s.optional(s.lazy(() => analyticsMetadataTypeSchema)),
      contextData: s.optional(s.lazy(() => contextDataTypeSchema)),
      clientMetadata: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        challengeName: "ChallengeName",
        challengeResponses: "ChallengeResponses",
        session: "Session",
        analyticsMetadata: "AnalyticsMetadata",
        contextData: "ContextData",
        clientMetadata: "ClientMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
