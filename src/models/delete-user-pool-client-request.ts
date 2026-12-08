import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteUserPoolClientRequest = {
  /** The ID of the user pool where you want to delete the client. */
  userPoolId: string;
  /** The ID of the user pool app client that you want to delete. */
  clientId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteUserPoolClientRequestSchema: Schema<DeleteUserPoolClientRequest> =
  s.object<DeleteUserPoolClientRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
      },
    },
    { additionalProperties: s.json() },
  );
