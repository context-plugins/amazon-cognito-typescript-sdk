import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  userPoolTokenSessionConfigTypeSchema,
  type UserPoolTokenSessionConfigType,
} from "./user-pool-token-session-config-type.js";
import { userSessionTrackingSchema, type UserSessionTracking } from "./user-session-tracking.js";

export type GetUserPoolSessionConfigurationResponse = {
  /** The ID of the user pool that the session configuration applies to. */
  userPoolId?: string;
  /** Indicates whether session tracking is enabled for the user pool. */
  userSessionTracking?: UserSessionTracking;
  tokenSession?: UserPoolTokenSessionConfigType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserPoolSessionConfigurationResponseSchema: Schema<GetUserPoolSessionConfigurationResponse> =
  s.object<GetUserPoolSessionConfigurationResponse>(
    {
      userPoolId: s.optional(s.string()),
      userSessionTracking: s.optional(s.lazy(() => userSessionTrackingSchema)),
      tokenSession: s.optional(s.lazy(() => userPoolTokenSessionConfigTypeSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        userSessionTracking: "UserSessionTracking",
        tokenSession: "TokenSession",
      },
    },
    { additionalProperties: s.json() },
  );
