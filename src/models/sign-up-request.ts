import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analyticsMetadataTypeSchema, type AnalyticsMetadataType } from "./analytics-metadata-type.js";
import { attributeTypeSchema, type AttributeType } from "./attribute-type.js";
import { userContextDataTypeSchema, type UserContextDataType } from "./user-context-data-type.js";

export type SignUpRequest = {
  /** The ID of the app client where the user wants to sign up. */
  clientId: string;
  /**
   * A keyed-hash message authentication code (HMAC) calculated using the secret key of a user pool
   * client and username plus the client ID in the message. For more information about SecretHash,
   * see Computing secret hash values.
   */
  secretHash?: string;
  /**
   * The username of the user that you want to sign up. The value of this parameter is typically a
   * username, but can be any alias attribute in your user pool.
   */
  username: string;
  /**
   * The user's proposed password. The password must comply with the password requirements of your
   * user pool. Users can sign up without a password when your user pool supports passwordless
   * sign-in with email or SMS OTPs. To create a user with no password, omit this parameter or
   * submit a blank value. You can only create a passwordless user when passwordless sign-in is
   * available.
   */
  password?: string;
  /**
   * An array of name-value pairs representing user attributes. For custom attributes, include a
   * custom: prefix in the attribute name, for example custom:department.
   */
  userAttributes?: AttributeType[];
  /**
   * Temporary user attributes that contribute to the outcomes of your pre sign-up Lambda trigger.
   * This set of key-value pairs are for custom validation of information that you collect from your
   * users but don't need to retain. Your Lambda function can analyze this additional data and act
   * on it. Your function can automatically confirm and verify select users or perform external API
   * operations like logging user attributes and validation data to Amazon CloudWatch Logs. For more
   * information about the pre sign-up Lambda trigger, see Pre sign-up Lambda trigger.
   */
  validationData?: AttributeType[];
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

export const signUpRequestSchema: Schema<SignUpRequest> = s.object<SignUpRequest>(
  {
    clientId: s.string(),
    secretHash: s.optional(s.string()),
    username: s.string(),
    password: s.optional(s.string()),
    userAttributes: s.optional(s.array(s.lazy(() => attributeTypeSchema))),
    validationData: s.optional(s.array(s.lazy(() => attributeTypeSchema))),
    analyticsMetadata: s.optional(s.lazy(() => analyticsMetadataTypeSchema)),
    userContextData: s.optional(s.lazy(() => userContextDataTypeSchema)),
    clientMetadata: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      clientId: "ClientId",
      secretHash: "SecretHash",
      username: "Username",
      password: "Password",
      userAttributes: "UserAttributes",
      validationData: "ValidationData",
      analyticsMetadata: "AnalyticsMetadata",
      userContextData: "UserContextData",
      clientMetadata: "ClientMetadata",
    },
  },
  { additionalProperties: s.json() },
);
