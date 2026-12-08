import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetUserAttributeVerificationCodeRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** The name of the attribute that the user wants to verify, for example email. */
  attributeName: string;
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

export const getUserAttributeVerificationCodeRequestSchema: Schema<GetUserAttributeVerificationCodeRequest> =
  s.object<GetUserAttributeVerificationCodeRequest>(
    {
      accessToken: s.string(),
      attributeName: s.string(),
      clientMetadata: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        accessToken: "AccessToken",
        attributeName: "AttributeName",
        clientMetadata: "ClientMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
