import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsMetadataTypeSchema, type AnalyticsMetadataType } from "./analytics-metadata-type.js";
import { userContextDataTypeSchema, type UserContextDataType } from "./user-context-data-type.js";

export type ConfirmForgotPasswordRequest = {
  /**
   * The ID of the app client where the user wants to reset their password. This parameter is an
   * identifier of the client application that users are resetting their password from, but this
   * operation resets users' irrespective of the app clients they sign in to.
   */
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
  /**
   * The confirmation code that your user pool delivered when your user requested to reset their
   * password.
   */
  confirmationCode: string;
  /** The new password that your user wants to set. */
  password: string;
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

export const confirmForgotPasswordRequestSchema: Schema<ConfirmForgotPasswordRequest> =
  s.object<ConfirmForgotPasswordRequest>(
    {
      clientId: s.string(),
      secretHash: s.optional(s.string()),
      username: s.string(),
      confirmationCode: s.string(),
      password: s.string(),
      analyticsMetadata: s.optional(s.lazy(() => analyticsMetadataTypeSchema)),
      userContextData: s.optional(s.lazy(() => userContextDataTypeSchema)),
      clientMetadata: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        clientId: "ClientId",
        secretHash: "SecretHash",
        username: "Username",
        confirmationCode: "ConfirmationCode",
        password: "Password",
        analyticsMetadata: "AnalyticsMetadata",
        userContextData: "UserContextData",
        clientMetadata: "ClientMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
