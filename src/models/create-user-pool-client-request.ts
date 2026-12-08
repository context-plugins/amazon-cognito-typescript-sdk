import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedOAuthFlowSchema, type AllowedOAuthFlow } from "./allowed-oauth-flow.js";
import {
  analyticsConfigurationTypeSchema,
  type AnalyticsConfigurationType,
} from "./analytics-configuration-type.js";
import { explicitAuthFlowSchema, type ExplicitAuthFlow } from "./explicit-auth-flow.js";
import {
  preventUserExistenceErrorsSchema,
  type PreventUserExistenceErrors,
} from "./prevent-user-existence-errors.js";
import {
  refreshTokenRotationTypeSchema,
  type RefreshTokenRotationType,
} from "./refresh-token-rotation-type.js";
import { tokenValidityUnitsTypeSchema, type TokenValidityUnitsType } from "./token-validity-units-type.js";

export type CreateUserPoolClientRequest = {
  /** The ID of the user pool where you want to create an app client. */
  userPoolId: string;
  /** A friendly name for the app client that you want to create. */
  clientName: string;
  /**
   * When true, generates a client secret for the app client. Client secrets are used with
   * server-side and machine-to-machine applications. Client secrets are automatically generated;
   * you can't specify a secret value. For more information, see App client types.
   */
  generateSecret?: boolean;
  /**
   * A custom client secret that you want to use for the app client. You cannot specify both
   * GenerateSecret as true and provide a ClientSecret value.
   */
  clientSecret?: string;
  /**
   * The refresh token time limit. After this limit expires, your user can't use their refresh
   * token. To specify the time unit for RefreshTokenValidity as seconds, minutes, hours, or days,
   * set a TokenValidityUnits value in your API request. For example, when you set
   * RefreshTokenValidity as 10 and TokenValidityUnits as days, your user can refresh their session
   * and retrieve new access and ID tokens for 10 days. The default time unit for
   * RefreshTokenValidity in an API request is days. You can't set RefreshTokenValidity to 0. If you
   * do, Amazon Cognito overrides the value with the default value of 30 da
   */
  refreshTokenValidity?: number;
  /**
   * The access token time limit. After this limit expires, your user can't use their access token.
   * To specify the time unit for AccessTokenValidity as seconds, minutes, hours, or days, set a
   * TokenValidityUnits value in your API request. For example, when you set AccessTokenValidity to
   * 10 and TokenValidityUnits to hours, your user can authorize access with their access token for
   * 10 hours. The default time unit for AccessTokenValidity in an API request is hours. Valid range
   * is displayed below in seconds. If you don't specify otherwise in the configuration of your app
   * client, your access tokens are v
   */
  accessTokenValidity?: number;
  /**
   * The ID token time limit. After this limit expires, your user can't use their ID token. To
   * specify the time unit for IdTokenValidity as seconds, minutes, hours, or days, set a
   * TokenValidityUnits value in your API request. For example, when you set IdTokenValidity as 10
   * and TokenValidityUnits as hours, your user can authenticate their session with their ID token
   * for 10 hours. The default time unit for IdTokenValidity in an API request is hours. Valid range
   * is displayed below in seconds. If you don't specify otherwise in the configuration of your app
   * client, your ID tokens are valid for one hour.
   */
  idTokenValidity?: number;
  tokenValidityUnits?: TokenValidityUnitsType;
  /**
   * The list of user attributes that you want your app client to have read access to. After your
   * user authenticates in your app, their access token authorizes them to read their own attribute
   * value for any attribute in this list. When you don't specify the ReadAttributes for your app
   * client, your app can read the values of email_verified, phone_number_verified, and the standard
   * attributes of your user pool. When your user pool app client has read access to these default
   * attributes, ReadAttributes doesn't return any information. Amazon Cognito only populates
   * ReadAttributes in the API response if yo
   */
  readAttributes?: string[];
  /**
   * The list of user attributes that you want your app client to have write access to. After your
   * user authenticates in your app, their access token authorizes them to set or modify their own
   * attribute value for any attribute in this list. When you don't specify the WriteAttributes for
   * your app client, your app can write the values of the Standard attributes of your user pool.
   * When your user pool has write access to these default attributes, WriteAttributes doesn't
   * return any information. Amazon Cognito only populates WriteAttributes in the API response if
   * you have specified your own custom set of
   */
  writeAttributes?: string[];
  /**
   * The authentication flows that you want your user pool client to support. For each app client in
   * your user pool, you can sign in your users with any combination of one or more flows, including
   * with a user name and Secure Remote Password (SRP), a user name and password, or a custom
   * authentication process that you define with Lambda functions. If you don't specify a value for
   * ExplicitAuthFlows, your app client supports ALLOW_REFRESH_TOKEN_AUTH, ALLOW_USER_SRP_AUTH, and
   * ALLOW_CUSTOM_AUTH. The values for authentication flow options include the following.
   * ALLOW_USER_AUTH: Enable selection-based sign
   */
  explicitAuthFlows?: ExplicitAuthFlow[];
  /**
   * A list of provider names for the identity providers (IdPs) that are supported on this client.
   * The following are supported: COGNITO, Facebook, Google, SignInWithApple, and LoginWithAmazon.
   * You can also specify the names that you configured for the SAML and OIDC IdPs in your user
   * pool, for example MySAMLIdP or MyOIDCIdP. This parameter sets the IdPs that managed login will
   * display on the login page for your app client. The removal of COGNITO from this list doesn't
   * prevent authentication operations for local users with the user pools API in an Amazon Web
   * Services SDK. The only way to prevent SDK-
   */
  supportedIdentityProviders?: string[];
  /**
   * A list of allowed redirect, or callback, URLs for managed login authentication. These URLs are
   * the paths where you want to send your users' browsers after they complete authentication with
   * managed login or a third-party IdP. Typically, callback URLs are the home of an application
   * that uses OAuth or OIDC libraries to process authentication outcomes. A redirect URI must meet
   * the following requirements: Be an absolute URI. Be registered with the authorization server.
   * Amazon Cognito doesn't accept authorization requests with redirect_uri values that aren't in
   * the list of CallbackURLs that you prov
   */
  callbackUrLs?: string[];
  /**
   * A list of allowed logout URLs for managed login authentication. When you pass logout_uri and
   * client_id parameters to /logout, Amazon Cognito signs out your user and redirects them to the
   * logout URL. This parameter describes the URLs that you want to be the permitted targets of
   * logout_uri. A typical use of these URLs is when a user selects "Sign out" and you redirect them
   * to your public homepage. For more information, see Logout endpoint.
   */
  logoutUrLs?: string[];
  /**
   * The default redirect URI. In app clients with one assigned IdP, replaces redirect_uri in
   * authentication requests. Must be in the CallbackURLs list.
   */
  defaultRedirectUri?: string;
  /**
   * The OAuth grant types that you want your app client to generate for clients in managed login
   * authentication. To create an app client that generates client credentials grants, you must add
   * client_credentials as the only allowed OAuth flow. code Use a code grant flow, which provides
   * an authorization code as the response. This code can be exchanged for access tokens with the
   * /oauth2/token endpoint. implicit Issue the access token, and the ID token when scopes like
   * openid and profile are requested, directly to your user. client_credentials Issue the access
   * token from the /oauth2/token endpoint dir
   */
  allowedOAuthFlows?: AllowedOAuthFlow[];
  /**
   * The OAuth, OpenID Connect (OIDC), and custom scopes that you want to permit your app client to
   * authorize access with. Scopes govern access control to user pool self-service API operations,
   * user data from the userInfo endpoint, and third-party APIs. Scope values include phone, email,
   * openid, and profile. The aws.cognito.signin.user.admin scope authorizes user self-service
   * operations. Custom scopes with resource servers authorize access to external APIs.
   */
  allowedOAuthScopes?: string[];
  /**
   * Set to true to use OAuth 2.0 authorization server features in your app client. This parameter
   * must have a value of true before you can configure the following features in your app client.
   * CallBackURLs: Callback URLs. LogoutURLs: Sign-out redirect URLs. AllowedOAuthScopes: OAuth 2.0
   * scopes. AllowedOAuthFlows: Support for authorization code, implicit, and client credentials
   * OAuth 2.0 grants. To use authorization server features, configure one of these features in the
   * Amazon Cognito console or set AllowedOAuthFlowsUserPoolClient to true in a CreateUserPoolClient
   * or UpdateUserPoolClient API reques
   */
  allowedOAuthFlowsUserPoolClient?: boolean;
  analyticsConfiguration?: AnalyticsConfigurationType;
  /**
   * When ENABLED, suppresses messages that might indicate a valid user exists when someone attempts
   * sign-in. This parameters sets your preference for the errors and responses that you want Amazon
   * Cognito APIs to return during authentication, account confirmation, and password recovery when
   * the user doesn't exist in the user pool. When set to ENABLED and the user doesn't exist,
   * authentication returns an error indicating either the username or password was incorrect.
   * Account confirmation and password recovery return a response indicating a code was sent to a
   * simulated destination. When set to LEGACY
   */
  preventUserExistenceErrors?: PreventUserExistenceErrors;
  /**
   * Activates or deactivates token revocation in the target app client. If you don't include this
   * parameter, token revocation is automatically activated for the new user pool client.
   */
  enableTokenRevocation?: boolean;
  /**
   * When true, your application can include additional UserContextData in authentication requests.
   * This data includes the IP address, and contributes to analysis by threat protection features.
   * For more information about propagation of user context data, see Adding session data to API
   * requests. If you don’t include this parameter, you can't send the source IP address to Amazon
   * Cognito threat protection features. You can only activate
   * EnablePropagateAdditionalUserContextData in an app client that has a client secret.
   */
  enablePropagateAdditionalUserContextData?: boolean;
  /**
   * Amazon Cognito creates a session token for each API request in an authentication flow.
   * AuthSessionValidity is the duration, in minutes, of that session token. Your user pool native
   * user must respond to each authentication challenge before the session expires.
   */
  authSessionValidity?: number;
  refreshTokenRotation?: RefreshTokenRotationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserPoolClientRequestSchema: Schema<CreateUserPoolClientRequest> =
  s.object<CreateUserPoolClientRequest>(
    {
      userPoolId: s.string(),
      clientName: s.string(),
      generateSecret: s.optional(s.boolean()),
      clientSecret: s.optional(s.string()),
      refreshTokenValidity: s.optional(s.int()),
      accessTokenValidity: s.optional(s.int()),
      idTokenValidity: s.optional(s.int()),
      tokenValidityUnits: s.optional(s.lazy(() => tokenValidityUnitsTypeSchema)),
      readAttributes: s.optional(s.array(s.string())),
      writeAttributes: s.optional(s.array(s.string())),
      explicitAuthFlows: s.optional(s.array(s.lazy(() => explicitAuthFlowSchema))),
      supportedIdentityProviders: s.optional(s.array(s.string())),
      callbackUrLs: s.optional(s.array(s.string())),
      logoutUrLs: s.optional(s.array(s.string())),
      defaultRedirectUri: s.optional(s.string()),
      allowedOAuthFlows: s.optional(s.array(s.lazy(() => allowedOAuthFlowSchema))),
      allowedOAuthScopes: s.optional(s.array(s.string())),
      allowedOAuthFlowsUserPoolClient: s.optional(s.boolean()),
      analyticsConfiguration: s.optional(s.lazy(() => analyticsConfigurationTypeSchema)),
      preventUserExistenceErrors: s.optional(s.lazy(() => preventUserExistenceErrorsSchema)),
      enableTokenRevocation: s.optional(s.boolean()),
      enablePropagateAdditionalUserContextData: s.optional(s.boolean()),
      authSessionValidity: s.optional(s.int()),
      refreshTokenRotation: s.optional(s.lazy(() => refreshTokenRotationTypeSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        clientName: "ClientName",
        generateSecret: "GenerateSecret",
        clientSecret: "ClientSecret",
        refreshTokenValidity: "RefreshTokenValidity",
        accessTokenValidity: "AccessTokenValidity",
        idTokenValidity: "IdTokenValidity",
        tokenValidityUnits: "TokenValidityUnits",
        readAttributes: "ReadAttributes",
        writeAttributes: "WriteAttributes",
        explicitAuthFlows: "ExplicitAuthFlows",
        supportedIdentityProviders: "SupportedIdentityProviders",
        callbackUrLs: "CallbackURLs",
        logoutUrLs: "LogoutURLs",
        defaultRedirectUri: "DefaultRedirectURI",
        allowedOAuthFlows: "AllowedOAuthFlows",
        allowedOAuthScopes: "AllowedOAuthScopes",
        allowedOAuthFlowsUserPoolClient: "AllowedOAuthFlowsUserPoolClient",
        analyticsConfiguration: "AnalyticsConfiguration",
        preventUserExistenceErrors: "PreventUserExistenceErrors",
        enableTokenRevocation: "EnableTokenRevocation",
        enablePropagateAdditionalUserContextData: "EnablePropagateAdditionalUserContextData",
        authSessionValidity: "AuthSessionValidity",
        refreshTokenRotation: "RefreshTokenRotation",
      },
    },
    { additionalProperties: s.json() },
  );
