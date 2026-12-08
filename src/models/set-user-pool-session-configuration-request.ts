import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userPoolTokenSessionConfigTypeSchema,
  type UserPoolTokenSessionConfigType,
} from "./user-pool-token-session-config-type.js";
import {
  userSessionTrackingSetUserPoolSessionConfigurationRequestSchema,
  type UserSessionTrackingSetUserPoolSessionConfigurationRequest,
} from "./user-session-tracking-set-user-pool-session-configuration-request.js";

export type SetUserPoolSessionConfigurationRequest = {
  /** The ID of the user pool where you want to configure session tracking. */
  userPoolId: string;
  /**
   * Specifies whether Amazon Cognito tracks sessions for users in the user pool. Set this value to
   * ENABLED to turn on server-side session tracking, or DISABLED to turn it off. When you set this
   * value to DISABLED while the user pool remains active, existing client-level session
   * configurations are retained but dormant, and are reactivated when you enable tracking again.
   */
  userSessionTracking: UserSessionTrackingSetUserPoolSessionConfigurationRequest;
  tokenSession: UserPoolTokenSessionConfigType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUserPoolSessionConfigurationRequestSchema: Schema<SetUserPoolSessionConfigurationRequest> =
  s.object<SetUserPoolSessionConfigurationRequest>(
    {
      userPoolId: s.string(),
      userSessionTracking: userSessionTrackingSetUserPoolSessionConfigurationRequestSchema,
      tokenSession: userPoolTokenSessionConfigTypeSchema,
      _keysMap: {
        userPoolId: "UserPoolId",
        userSessionTracking: "UserSessionTracking",
        tokenSession: "TokenSession",
      },
    },
    { additionalProperties: s.json() },
  );
