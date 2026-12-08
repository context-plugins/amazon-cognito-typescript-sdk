import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionLocationTypeSchema, type SessionLocationType } from "./session-location-type.js";
import { sessionTypeSchema, type SessionType } from "./session-type.js";

export type SessionDescriptionType = {
  /**
   * The unique identifier for the session. This is a 28-character string of lowercase letters and
   * digits, prefixed with tkn for a token session or sso for an SSO session.
   */
  sessionId?: string;
  /** The type of the session. Valid values are TOKEN and SSO. */
  sessionType?: SessionType;
  /** The ID of the app client that the session belongs to. */
  clientId?: string;
  /** The date and time when the session was created. */
  createDate?: Date;
  /**
   * The date and time of the most recent activity on the session. For a token session, this is the
   * most recent token refresh or rotation; a new authentication creates a new token session rather
   * than updating an existing one. For an SSO session, this is the most recent authentication,
   * token grant, or token rotation.
   */
  lastActiveDate?: Date;
  /**
   * A description of the device associated with the most recent activity on the session, derived
   * from the parsed user agent (operating system and browser or app). Amazon Cognito overwrites
   * this value on each sign-in, refresh, and rotation. The value can be unknown. The maximum length
   * is 1,024 characters.
   */
  deviceType?: string;
  /**
   * The IP address associated with the most recent activity on the session. Amazon Cognito
   * overwrites this value on each refresh and rotation. The maximum length is 128 characters.
   */
  lastIpAddress?: string;
  lastLocation?: SessionLocationType;
  /**
   * For a token session, the ID of the SSO session that the token session originated from. This
   * value is null for sessions that were initiated through the API and didn't come through an SSO
   * session. Amazon Cognito returns this value for token sessions only.
   */
  originSessionId?: string;
  /**
   * Specifies whether this session matches the access token supplied in the request. This value is
   * always false for the AdminListUserSessions operation, which doesn't take an access token.
   */
  isCurrentSession?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionDescriptionTypeSchema: Schema<SessionDescriptionType> = s.object<SessionDescriptionType>(
  {
    sessionId: s.optional(s.string()),
    sessionType: s.optional(s.lazy(() => sessionTypeSchema)),
    clientId: s.optional(s.string()),
    createDate: s.optional(s.dateTime()),
    lastActiveDate: s.optional(s.dateTime()),
    deviceType: s.optional(s.string()),
    lastIpAddress: s.optional(s.string()),
    lastLocation: s.optional(s.lazy(() => sessionLocationTypeSchema)),
    originSessionId: s.optional(s.string()),
    isCurrentSession: s.optional(s.boolean()),
    _keysMap: {
      sessionId: "SessionId",
      sessionType: "SessionType",
      clientId: "ClientId",
      createDate: "CreateDate",
      lastActiveDate: "LastActiveDate",
      deviceType: "DeviceType",
      lastIpAddress: "LastIPAddress",
      lastLocation: "LastLocation",
      originSessionId: "OriginSessionId",
      isCurrentSession: "IsCurrentSession",
    },
  },
  { additionalProperties: s.json() },
);
