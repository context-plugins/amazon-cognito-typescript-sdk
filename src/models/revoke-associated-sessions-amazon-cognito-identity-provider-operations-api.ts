import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to also revoke the sessions that are linked to the targeted session. NONE, the
 * default, revokes only the targeted session. LINKED also revokes the directly linked session or
 * sessions, interpreted relative to the type of the targeted session: revoking a token session also
 * revokes the parent SSO session it came through, and revoking an SSO session also revokes the
 * token sessions that came through it. The set of linked sessions is eventually consistent, so
 * associated sessions are typically revoked within a few seconds.
 */
export const RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi = {
  None: "NONE",
  Linked: "LINKED",
} as const;
export type RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi =
  | (typeof RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi)[keyof typeof RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi]
  | (string & {});

export const revokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApiSchema: EnumSchema<RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi> =
  s.enumOf<RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi>(
    RevokeAssociatedSessionsAmazonCognitoIdentityProviderOperationsApi,
  );
