import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientSsoSessionConfigTypeSchema,
  type ClientSsoSessionConfigType,
} from "./client-sso-session-config-type.js";

export type SetUserPoolClientSessionConfigurationResponse = {
  /** The ID of the user pool that contains the app client. */
  userPoolId?: string;
  /** The ID of the app client that the session configuration was applied to. */
  clientId?: string;
  ssoSession?: ClientSsoSessionConfigType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUserPoolClientSessionConfigurationResponseSchema: Schema<SetUserPoolClientSessionConfigurationResponse> =
  s.object<SetUserPoolClientSessionConfigurationResponse>(
    {
      userPoolId: s.optional(s.string()),
      clientId: s.optional(s.string()),
      ssoSession: s.optional(s.lazy(() => clientSsoSessionConfigTypeSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientId: "ClientId",
        ssoSession: "SSOSession",
      },
    },
    { additionalProperties: s.json() },
  );
