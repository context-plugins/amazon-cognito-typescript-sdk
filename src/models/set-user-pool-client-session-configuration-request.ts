import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSsoSessionConfigTypeSchema,
  type ClientSsoSessionConfigType,
} from "./client-sso-session-config-type.js";

export type SetUserPoolClientSessionConfigurationRequest = {
  /** The ID of the user pool that contains the app client. */
  userPoolId: string;
  /** The ID of the app client that you want to configure. */
  clientId: string;
  ssoSession: ClientSsoSessionConfigType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUserPoolClientSessionConfigurationRequestSchema: Schema<SetUserPoolClientSessionConfigurationRequest> =
  s.object<SetUserPoolClientSessionConfigurationRequest>(
    {
      userPoolId: s.string(),
      clientId: s.string(),
      ssoSession: clientSsoSessionConfigTypeSchema,
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        ssoSession: "SSOSession",
      },
    },
    { additionalProperties: s.json() },
  );
