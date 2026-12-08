import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  revokeAssociatedSessionsSchema,
  type RevokeAssociatedSessions,
} from "./revoke-associated-sessions.js";

export type RevokeTokenRequest = {
  /** The refresh token that you want to revoke. */
  token: string;
  /** The ID of the app client where the token that you want to revoke was issued. */
  clientId: string;
  /** The client secret of the requested app client, if the client has a secret. */
  clientSecret?: string;
  /**
   * Specifies whether to also revoke the SSO session that is linked to the token session being
   * revoked. NONE, the default, revokes only the token session that is associated with the refresh
   * token. LINKED also revokes the parent SSO session that the token session came through; the
   * other token sessions that came through that SSO session aren't revoked. LINKED has no effect
   * when session tracking is disabled or when the token session has no parent SSO session.
   */
  revokeAssociatedSessions?: RevokeAssociatedSessions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokeTokenRequestSchema: Schema<RevokeTokenRequest> = s.object<RevokeTokenRequest>(
  {
    token: s.string(),
    clientId: s.string(),
    clientSecret: s.optional(s.string()),
    revokeAssociatedSessions: s.optional(s.lazy(() => revokeAssociatedSessionsSchema)),
    _keysMap: {
      token: "Token",
      clientId: "ClientId",
      clientSecret: "ClientSecret",
      revokeAssociatedSessions: "RevokeAssociatedSessions",
    },
  },
  { additionalProperties: s.json() },
);
