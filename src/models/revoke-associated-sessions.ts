import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to also revoke the SSO session that is linked to the token session being
 * revoked. NONE, the default, revokes only the token session that is associated with the refresh
 * token. LINKED also revokes the parent SSO session that the token session came through; the other
 * token sessions that came through that SSO session aren't revoked. LINKED has no effect when
 * session tracking is disabled or when the token session has no parent SSO session.
 */
export const RevokeAssociatedSessions = {
  None: "NONE",
  Linked: "LINKED",
} as const;
export type RevokeAssociatedSessions =
  | (typeof RevokeAssociatedSessions)[keyof typeof RevokeAssociatedSessions]
  | (string & {});

export const revokeAssociatedSessionsSchema: EnumSchema<RevokeAssociatedSessions> =
  s.enumOf<RevokeAssociatedSessions>(RevokeAssociatedSessions);
