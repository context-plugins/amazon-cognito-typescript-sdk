import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserPoolClientSecretRequest = {
  /** The ID of the user pool that contains the app client. */
  userPoolId: string;
  /** The ID of the app client from which you want to delete the secret. */
  clientId: string;
  /** The unique identifier of the client secret you want to delete. */
  clientSecretId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserPoolClientSecretRequestSchema: Schema<DeleteUserPoolClientSecretRequest> =
  s.object<DeleteUserPoolClientSecretRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      clientSecretId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        clientSecretId: "ClientSecretId",
      },
    },
    { additionalProperties: s.json() },
  );
