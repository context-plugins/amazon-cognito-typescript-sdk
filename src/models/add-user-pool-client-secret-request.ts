import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddUserPoolClientSecretRequest = {
  /** The ID of the user pool that contains the app client. */
  userPoolId: string;
  /** The ID of the app client for which you want to create a new secret. */
  clientId: string;
  /**
   * The client secret value you want to use. If you don't provide this parameter, Amazon Cognito
   * generates a secure secret for you.
   */
  clientSecret?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addUserPoolClientSecretRequestSchema: Schema<AddUserPoolClientSecretRequest> =
  s.object<AddUserPoolClientSecretRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      clientSecret: s.optional(s.string()),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        clientSecret: "ClientSecret",
      },
    },
    { additionalProperties: s.json() },
  );
