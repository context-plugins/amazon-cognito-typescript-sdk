import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  revokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApiSchema,
  type RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi,
} from "./revoke-associated-sessions-amazon-cognito-identity-provider-operations-api.js";

export type AdminRevokeUserSessionRequest = {
  /** The ID of the user pool that contains the session. */
  userPoolId: string;
  /**
   * The username of the user who owns the session. The username must match the user associated with
   * the SessionId, to confirm they are the intended target user.
   */
  username: string;
  /**
   * The ID of the session to revoke. This is a 28-character string of lowercase letters and digits,
   * prefixed with tkn for a token session or sso for an SSO session.
   */
  sessionId: string;
  /**
   * Specifies whether to also revoke the sessions that are linked to the targeted session. NONE,
   * the default, revokes only the targeted session. LINKED also revokes the directly linked session
   * or sessions, interpreted relative to the type of the targeted session: revoking a token session
   * also revokes the parent SSO session it came through, and revoking an SSO session also revokes
   * the token sessions that came through it. The set of linked sessions is eventually consistent,
   * so associated sessions are typically revoked within a few seconds.
   */
  revokeAssociatedSessions?: RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminRevokeUserSessionRequestSchema: Schema<AdminRevokeUserSessionRequest> =
  s.object<AdminRevokeUserSessionRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      sessionId: s.string(),
      revokeAssociatedSessions: s.optional(
        s.lazy(() => revokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApiSchema),
      ),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        sessionId: "SessionId",
        revokeAssociatedSessions: "RevokeAssociatedSessions",
      },
    },
    { additionalProperties: s.json() },
  );
