import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userPoolTokenSessionConfigTypeSchema,
  type UserPoolTokenSessionConfigType,
} from "./user-pool-token-session-config-type.js";
import {
  userSessionTrackingSetUserPoolSessionConfigurationResponseSchema,
  type UserSessionTrackingSetUserPoolSessionConfigurationResponse,
} from "./user-session-tracking-set-user-pool-session-configuration-response.js";

export type SetUserPoolSessionConfigurationResponse = {
  /** The ID of the user pool that the session configuration was applied to. */
  userPoolId?: string;
  /** The session tracking setting that was applied to the user pool. */
  userSessionTracking?: UserSessionTrackingSetUserPoolSessionConfigurationResponse;
  tokenSession?: UserPoolTokenSessionConfigType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUserPoolSessionConfigurationResponseSchema: Schema<SetUserPoolSessionConfigurationResponse> =
  s.object<SetUserPoolSessionConfigurationResponse>(
    {
      userPoolId: s.optional(s.string()),
      userSessionTracking: s.optional(
        s.lazy(() => userSessionTrackingSetUserPoolSessionConfigurationResponseSchema),
      ),
      tokenSession: s.optional(s.lazy(() => userPoolTokenSessionConfigTypeSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        userSessionTracking: "UserSessionTracking",
        tokenSession: "TokenSession",
      },
    },
    { additionalProperties: s.json() },
  );
