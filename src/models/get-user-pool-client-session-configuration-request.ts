import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetUserPoolClientSessionConfigurationRequest = {
  /** The ID of the user pool that contains the app client. */
  userPoolId: string;
  /** The ID of the app client where you want to retrieve the session configuration. */
  clientId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserPoolClientSessionConfigurationRequestSchema: Schema<GetUserPoolClientSessionConfigurationRequest> =
  s.object<GetUserPoolClientSessionConfigurationRequest>(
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
