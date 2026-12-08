import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsMetadataTypeSchema, type AnalyticsMetadataType } from "./analytics-metadata-type.js";
import { userContextDataTypeSchema, type UserContextDataType } from "./user-context-data-type.js";

export type ConfirmSignUpRequest = {
  /** The ID of the app client associated with the user pool. */
  clientId: string;
  /**
   * A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool
   * client and username plus the client ID in the message. For more information about SecretHash,
   * see Computing secret hash values.
   */
  secretHash?: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /** The confirmation code that your user pool sent in response to the SignUp request. */
  confirmationCode: string;
  /**
   * When true, forces user confirmation despite any existing aliases. Defaults to false. A value of
   * true migrates the alias from an existing user to the new user if an existing user already has
   * the phone number or email address as an alias. Say, for example, that an existing user has an
   * email attribute of bob@example.com and email is an alias in your user pool. If the new user
   * also has an email of bob@example.com and your ConfirmSignUp response sets ForceAliasCreation to
   * true, the new user can sign in with a username of bob@example.com and the existing user can no
   * longer do so. If false and an att
   */
  forceAliasCreation?: boolean;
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
  /**
   * The optional session ID from a SignUp API request. You can sign in a user directly from the
   * sign-up process with the USER_AUTH authentication flow.
   */
  session?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confirmSignUpRequestSchema: Schema<ConfirmSignUpRequest> = s.object<ConfirmSignUpRequest>(
  {
    clientId: s.string(),
    secretHash: s.optional(s.string()),
    username: s.string(),
    confirmationCode: s.string(),
    forceAliasCreation: s.optional(s.boolean()),
    analyticsMetadata: s.optional(s.lazy(() => analyticsMetadataTypeSchema)),
    userContextData: s.optional(s.lazy(() => userContextDataTypeSchema)),
    clientMetadata: s.optional(s.record(s.string(), s.string())),
    session: s.optional(s.string()),
    _keysMap: {
      clientId: "ClientId",
      secretHash: "SecretHash",
      username: "Username",
      confirmationCode: "ConfirmationCode",
      forceAliasCreation: "ForceAliasCreation",
      analyticsMetadata: "AnalyticsMetadata",
      userContextData: "UserContextData",
      clientMetadata: "ClientMetadata",
      session: "Session",
    },
  },
  { additionalProperties: s.json() },
);
