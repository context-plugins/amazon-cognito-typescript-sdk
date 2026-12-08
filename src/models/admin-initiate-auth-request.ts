import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsMetadataTypeSchema, type AnalyticsMetadataType } from "./analytics-metadata-type.js";
import { authFlowSchema, type AuthFlow } from "./auth-flow.js";
import { contextDataTypeSchema, type ContextDataType } from "./context-data-type.js";

export type AdminInitiateAuthRequest = {
  /** The ID of the user pool where the user wants to sign in. */
  userPoolId: string;
  /** The ID of the app client where the user wants to sign in. */
  clientId: string;
  /**
   * The authentication flow that you want to initiate. Each AuthFlow has linked AuthParameters that
   * you must submit. The following are some example flows. USER_AUTH The entry point for
   * choice-based authentication with passwords, one-time passwords, and WebAuthn authenticators.
   * Request a preferred authentication type or review available authentication types. From the
   * offered authentication types, select one in a challenge response and then authenticate with
   * that method in an additional challenge response. To activate this setting, your user pool must
   * be in the Essentials tier or higher. USER_SRP_AU
   */
  authFlow: AuthFlow;
  /**
   * The authentication parameters. These are inputs corresponding to the AuthFlow that you're
   * invoking. The following are some authentication flows and their parameters. Add a SECRET_HASH
   * parameter if your app client has a client secret. Add DEVICE_KEY if you want to bypass
   * multi-factor authentication with a remembered device. USER_AUTH USERNAME (required)
   * PREFERRED_CHALLENGE. If you don't provide a value for PREFERRED_CHALLENGE, Amazon Cognito
   * responds with the AvailableChallenges parameter that specifies the available sign-in methods.
   * TARGET_ACR_VALUES. An optional, space-separated list of the a
   */
  authParameters?: Record<string, string>;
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
  analyticsMetadata?: AnalyticsMetadataType;
  contextData?: ContextDataType;
  /**
   * The optional session ID from a ConfirmSignUp API request. You can sign in a user directly from
   * the sign-up process with an AuthFlow of USER_AUTH and AuthParameters of EMAIL_OTP or SMS_OTP,
   * depending on how your user pool sent the confirmation-code message.
   */
  session?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminInitiateAuthRequestSchema: Schema<AdminInitiateAuthRequest> =
  s.object<AdminInitiateAuthRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      authFlow: authFlowSchema,
      authParameters: s.optional(s.record(s.string(), s.string())),
      clientMetadata: s.optional(s.record(s.string(), s.string())),
      analyticsMetadata: s.optional(s.lazy(() => analyticsMetadataTypeSchema)),
      contextData: s.optional(s.lazy(() => contextDataTypeSchema)),
      session: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        authFlow: "AuthFlow",
        authParameters: "AuthParameters",
        clientMetadata: "ClientMetadata",
        analyticsMetadata: "AnalyticsMetadata",
        contextData: "ContextData",
        session: "Session",
      },
    },
    { additionalProperties: s.json() },
  );
