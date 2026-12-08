import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoIdentityProvider = {
  /**
   * The provider name for an Amazon Cognito user pool. For example,
   * cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789.
   */
  providerName?: string;
  /** The client ID for the Amazon Cognito user pool. */
  clientId?: string;
  /**
   * TRUE if server-side token validation is enabled for the identity provider’s token. Once you set
   * ServerSideTokenCheck to TRUE for an identity pool, that identity pool will check with the
   * integrated user pools to make sure that the user has not been globally signed out or deleted
   * before the identity pool provides an OIDC token or Amazon Web Services credentials for the
   * user. If the user is signed out or deleted, the identity pool will return a 400 Not Authorized
   * error.
   */
  serverSideTokenCheck?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoIdentityProviderSchema: Schema<CognitoIdentityProvider> =
  s.object<CognitoIdentityProvider>(
    {
      providerName: s.optional(s.string()),
      clientId: s.optional(s.string()),
      serverSideTokenCheck: s.optional(s.boolean()),
      _keysMap: {
        providerName: "ProviderName",
        clientId: "ClientId",
        serverSideTokenCheck: "ServerSideTokenCheck",
      },
    },
    { additionalProperties: s.json() },
  );
