import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsMetadataTypeSchema, type AnalyticsMetadataType } from "./analytics-metadata-type.js";
import { userContextDataTypeSchema, type UserContextDataType } from "./user-context-data-type.js";

export type ResendConfirmationCodeRequest = {
  /** The ID of the user pool app client where the user signed up. */
  clientId: string;
  /**
   * A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool
   * client and username plus the client ID in the message. For more information about SecretHash,
   * see Computing secret hash values.
   */
  secretHash?: string;
  userContextData?: UserContextDataType;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  analyticsMetadata?: AnalyticsMetadataType;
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

export const resendConfirmationCodeRequestSchema: Schema<ResendConfirmationCodeRequest> =
  s.object<ResendConfirmationCodeRequest>(
    {
      clientId: s.string(),
      secretHash: s.optional(s.string()),
      userContextData: s.optional(s.lazy(() => userContextDataTypeSchema)),
      username: s.string(),
      analyticsMetadata: s.optional(s.lazy(() => analyticsMetadataTypeSchema)),
      clientMetadata: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        clientId: "ClientId",
        secretHash: "SecretHash",
        userContextData: "UserContextData",
        username: "Username",
        analyticsMetadata: "AnalyticsMetadata",
        clientMetadata: "ClientMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
