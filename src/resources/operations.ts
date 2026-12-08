import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  alreadyStreamedExceptionSchema,
  type AlreadyStreamedException,
} from "../models/already-streamed-exception.js";
import { bulkPublishResponseSchema, type BulkPublishResponse } from "../models/bulk-publish-response.js";
import {
  cognitoSyncConcurrentModificationExceptionSchema,
  type CognitoSyncConcurrentModificationException,
} from "../models/cognito-sync-concurrent-modification-exception.js";
import {
  cognitoSyncInternalErrorExceptionSchema,
  type CognitoSyncInternalErrorException,
} from "../models/cognito-sync-internal-error-exception.js";
import {
  cognitoSyncInvalidParameterExceptionSchema,
  type CognitoSyncInvalidParameterException,
} from "../models/cognito-sync-invalid-parameter-exception.js";
import {
  cognitoSyncNotAuthorizedExceptionSchema,
  type CognitoSyncNotAuthorizedException,
} from "../models/cognito-sync-not-authorized-exception.js";
import {
  cognitoSyncResourceNotFoundExceptionSchema,
  type CognitoSyncResourceNotFoundException,
} from "../models/cognito-sync-resource-not-found-exception.js";
import {
  cognitoSyncTooManyRequestsExceptionSchema,
  type CognitoSyncTooManyRequestsException,
} from "../models/cognito-sync-too-many-requests-exception.js";
import {
  describeIdentityPoolUsageResponseSchema,
  type DescribeIdentityPoolUsageResponse,
} from "../models/describe-identity-pool-usage-response.js";
import {
  describeIdentityUsageResponseSchema,
  type DescribeIdentityUsageResponse,
} from "../models/describe-identity-usage-response.js";
import {
  getBulkPublishDetailsResponseSchema,
  type GetBulkPublishDetailsResponse,
} from "../models/get-bulk-publish-details-response.js";
import {
  getCognitoEventsResponseSchema,
  type GetCognitoEventsResponse,
} from "../models/get-cognito-events-response.js";
import {
  getIdentityPoolConfigurationResponseSchema,
  type GetIdentityPoolConfigurationResponse,
} from "../models/get-identity-pool-configuration-response.js";
import {
  identitypoolsConfigurationRequestSchema,
  type IdentitypoolsConfigurationRequest,
} from "../models/identitypools-configuration-request.js";
import {
  identitypoolsEventsRequestSchema,
  type IdentitypoolsEventsRequest,
} from "../models/identitypools-events-request.js";
import {
  identitypoolsIdentityDeviceRequestSchema,
  type IdentitypoolsIdentityDeviceRequest,
} from "../models/identitypools-identity-device-request.js";
import {
  invalidConfigurationExceptionSchema,
  type InvalidConfigurationException,
} from "../models/invalid-configuration-exception.js";
import {
  listIdentityPoolUsageResponseSchema,
  type ListIdentityPoolUsageResponse,
} from "../models/list-identity-pool-usage-response.js";
import { listRecordsResponseSchema, type ListRecordsResponse } from "../models/list-records-response.js";
import {
  registerDeviceResponseSchema,
  type RegisterDeviceResponse,
} from "../models/register-device-response.js";
import {
  setIdentityPoolConfigurationResponseSchema,
  type SetIdentityPoolConfigurationResponse,
} from "../models/set-identity-pool-configuration-response.js";
import {
  xAmzTargetAdminAddUserToGroupSchema,
  type XAmzTargetAdminAddUserToGroup,
} from "../models/xamz-target-admin-add-user-to-group.js";
import {
  xAmzTargetAdminConfirmSignUpSchema,
  type XAmzTargetAdminConfirmSignUp,
} from "../models/xamz-target-admin-confirm-sign-up.js";
import {
  xAmzTargetAdminCreateUserSchema,
  type XAmzTargetAdminCreateUser,
} from "../models/xamz-target-admin-create-user.js";
import {
  xAmzTargetAdminDeleteSoftwareTokenSchema,
  type XAmzTargetAdminDeleteSoftwareToken,
} from "../models/xamz-target-admin-delete-software-token.js";
import {
  xAmzTargetAdminDeleteUserAttributesSchema,
  type XAmzTargetAdminDeleteUserAttributes,
} from "../models/xamz-target-admin-delete-user-attributes.js";
import {
  xAmzTargetAdminDeleteUserSchema,
  type XAmzTargetAdminDeleteUser,
} from "../models/xamz-target-admin-delete-user.js";
import {
  xAmzTargetAdminDisableProviderForUserSchema,
  type XAmzTargetAdminDisableProviderForUser,
} from "../models/xamz-target-admin-disable-provider-for-user.js";
import {
  xAmzTargetAdminDisableUserSchema,
  type XAmzTargetAdminDisableUser,
} from "../models/xamz-target-admin-disable-user.js";
import {
  xAmzTargetAdminEnableUserSchema,
  type XAmzTargetAdminEnableUser,
} from "../models/xamz-target-admin-enable-user.js";
import {
  xAmzTargetAdminForgetDeviceSchema,
  type XAmzTargetAdminForgetDevice,
} from "../models/xamz-target-admin-forget-device.js";
import {
  xAmzTargetAdminGetDeviceSchema,
  type XAmzTargetAdminGetDevice,
} from "../models/xamz-target-admin-get-device.js";
import {
  xAmzTargetAdminGetUserAuthFactorsSchema,
  type XAmzTargetAdminGetUserAuthFactors,
} from "../models/xamz-target-admin-get-user-auth-factors.js";
import {
  xAmzTargetAdminGetUserSchema,
  type XAmzTargetAdminGetUser,
} from "../models/xamz-target-admin-get-user.js";
import {
  xAmzTargetAdminInitiateAuthSchema,
  type XAmzTargetAdminInitiateAuth,
} from "../models/xamz-target-admin-initiate-auth.js";
import {
  xAmzTargetAdminLinkProviderForUserSchema,
  type XAmzTargetAdminLinkProviderForUser,
} from "../models/xamz-target-admin-link-provider-for-user.js";
import {
  xAmzTargetAdminListDevicesSchema,
  type XAmzTargetAdminListDevices,
} from "../models/xamz-target-admin-list-devices.js";
import {
  xAmzTargetAdminListGroupsForUserSchema,
  type XAmzTargetAdminListGroupsForUser,
} from "../models/xamz-target-admin-list-groups-for-user.js";
import {
  xAmzTargetAdminListUserAuthEventsSchema,
  type XAmzTargetAdminListUserAuthEvents,
} from "../models/xamz-target-admin-list-user-auth-events.js";
import {
  xAmzTargetAdminListUserSessionsSchema,
  type XAmzTargetAdminListUserSessions,
} from "../models/xamz-target-admin-list-user-sessions.js";
import {
  xAmzTargetAdminRemoveUserFromGroupSchema,
  type XAmzTargetAdminRemoveUserFromGroup,
} from "../models/xamz-target-admin-remove-user-from-group.js";
import {
  xAmzTargetAdminResetUserPasswordSchema,
  type XAmzTargetAdminResetUserPassword,
} from "../models/xamz-target-admin-reset-user-password.js";
import {
  xAmzTargetAdminRespondToAuthChallengeSchema,
  type XAmzTargetAdminRespondToAuthChallenge,
} from "../models/xamz-target-admin-respond-to-auth-challenge.js";
import {
  xAmzTargetAdminRevokeUserSessionSchema,
  type XAmzTargetAdminRevokeUserSession,
} from "../models/xamz-target-admin-revoke-user-session.js";
import {
  xAmzTargetAdminSetUserMfaPreferenceSchema,
  type XAmzTargetAdminSetUserMfaPreference,
} from "../models/xamz-target-admin-set-user-mfa-preference.js";
import {
  xAmzTargetAdminSetUserPasswordSchema,
  type XAmzTargetAdminSetUserPassword,
} from "../models/xamz-target-admin-set-user-password.js";
import {
  xAmzTargetAdminSetUserSettingsSchema,
  type XAmzTargetAdminSetUserSettings,
} from "../models/xamz-target-admin-set-user-settings.js";
import {
  xAmzTargetAdminUpdateAuthEventFeedbackSchema,
  type XAmzTargetAdminUpdateAuthEventFeedback,
} from "../models/xamz-target-admin-update-auth-event-feedback.js";
import {
  xAmzTargetAdminUpdateDeviceStatusSchema,
  type XAmzTargetAdminUpdateDeviceStatus,
} from "../models/xamz-target-admin-update-device-status.js";
import {
  xAmzTargetAdminUpdateUserAttributesSchema,
  type XAmzTargetAdminUpdateUserAttributes,
} from "../models/xamz-target-admin-update-user-attributes.js";
import {
  xAmzTargetAdminUserGlobalSignOutSchema,
  type XAmzTargetAdminUserGlobalSignOut,
} from "../models/xamz-target-admin-user-global-sign-out.js";
import {
  xAmzTargetChangePasswordSchema,
  type XAmzTargetChangePassword,
} from "../models/xamz-target-change-password.js";
import {
  xAmzTargetCompleteWebAuthnRegistrationSchema,
  type XAmzTargetCompleteWebAuthnRegistration,
} from "../models/xamz-target-complete-web-authn-registration.js";
import {
  xAmzTargetConfirmDeviceSchema,
  type XAmzTargetConfirmDevice,
} from "../models/xamz-target-confirm-device.js";
import {
  xAmzTargetConfirmForgotPasswordSchema,
  type XAmzTargetConfirmForgotPassword,
} from "../models/xamz-target-confirm-forgot-password.js";
import {
  xAmzTargetConfirmSignUpSchema,
  type XAmzTargetConfirmSignUp,
} from "../models/xamz-target-confirm-sign-up.js";
import {
  xAmzTargetDeleteWebAuthnCredentialSchema,
  type XAmzTargetDeleteWebAuthnCredential,
} from "../models/xamz-target-delete-web-authn-credential.js";
import {
  xAmzTargetForgetDeviceSchema,
  type XAmzTargetForgetDevice,
} from "../models/xamz-target-forget-device.js";
import {
  xAmzTargetForgotPasswordSchema,
  type XAmzTargetForgotPassword,
} from "../models/xamz-target-forgot-password.js";
import {
  xAmzTargetGetClientTokenSchema,
  type XAmzTargetGetClientToken,
} from "../models/xamz-target-get-client-token.js";
import {
  xAmzTargetGetProvisionedLimitSchema,
  type XAmzTargetGetProvisionedLimit,
} from "../models/xamz-target-get-provisioned-limit.js";
import {
  xAmzTargetGetTokensFromRefreshTokenSchema,
  type XAmzTargetGetTokensFromRefreshToken,
} from "../models/xamz-target-get-tokens-from-refresh-token.js";
import {
  xAmzTargetGetUserAuthFactorsSchema,
  type XAmzTargetGetUserAuthFactors,
} from "../models/xamz-target-get-user-auth-factors.js";
import {
  xAmzTargetGetUserPoolClientSessionConfigurationSchema,
  type XAmzTargetGetUserPoolClientSessionConfiguration,
} from "../models/xamz-target-get-user-pool-client-session-configuration.js";
import {
  xAmzTargetGetUserPoolSessionConfigurationSchema,
  type XAmzTargetGetUserPoolSessionConfiguration,
} from "../models/xamz-target-get-user-pool-session-configuration.js";
import {
  xAmzTargetGlobalSignOutSchema,
  type XAmzTargetGlobalSignOut,
} from "../models/xamz-target-global-sign-out.js";
import {
  xAmzTargetInitiateAuthSchema,
  type XAmzTargetInitiateAuth,
} from "../models/xamz-target-initiate-auth.js";
import {
  xAmzTargetListUserSessionsSchema,
  type XAmzTargetListUserSessions,
} from "../models/xamz-target-list-user-sessions.js";
import {
  xAmzTargetListWebAuthnCredentialsSchema,
  type XAmzTargetListWebAuthnCredentials,
} from "../models/xamz-target-list-web-authn-credentials.js";
import {
  xAmzTargetLookupDeveloperIdentitySchema,
  type XAmzTargetLookupDeveloperIdentity,
} from "../models/xamz-target-lookup-developer-identity.js";
import {
  xAmzTargetMergeDeveloperIdentitiesSchema,
  type XAmzTargetMergeDeveloperIdentities,
} from "../models/xamz-target-merge-developer-identities.js";
import {
  xAmzTargetResendConfirmationCodeSchema,
  type XAmzTargetResendConfirmationCode,
} from "../models/xamz-target-resend-confirmation-code.js";
import {
  xAmzTargetRespondToAuthChallengeSchema,
  type XAmzTargetRespondToAuthChallenge,
} from "../models/xamz-target-respond-to-auth-challenge.js";
import {
  xAmzTargetRevokeUserSessionSchema,
  type XAmzTargetRevokeUserSession,
} from "../models/xamz-target-revoke-user-session.js";
import {
  xAmzTargetSetUserPoolClientSessionConfigurationSchema,
  type XAmzTargetSetUserPoolClientSessionConfiguration,
} from "../models/xamz-target-set-user-pool-client-session-configuration.js";
import {
  xAmzTargetSetUserPoolSessionConfigurationSchema,
  type XAmzTargetSetUserPoolSessionConfiguration,
} from "../models/xamz-target-set-user-pool-session-configuration.js";
import { xAmzTargetSignUpSchema, type XAmzTargetSignUp } from "../models/xamz-target-sign-up.js";
import {
  xAmzTargetStartWebAuthnRegistrationSchema,
  type XAmzTargetStartWebAuthnRegistration,
} from "../models/xamz-target-start-web-authn-registration.js";
import {
  xAmzTargetUnlinkDeveloperIdentitySchema,
  type XAmzTargetUnlinkDeveloperIdentity,
} from "../models/xamz-target-unlink-developer-identity.js";
import {
  xAmzTargetUnlinkIdentitySchema,
  type XAmzTargetUnlinkIdentity,
} from "../models/xamz-target-unlink-identity.js";
import {
  xAmzTargetUpdateProvisionedLimitSchema,
  type XAmzTargetUpdateProvisionedLimit,
} from "../models/xamz-target-update-provisioned-limit.js";
import {
  xAmzTargetVerifySoftwareTokenSchema,
  type XAmzTargetVerifySoftwareToken,
} from "../models/xamz-target-verify-software-token.js";
import {
  xAmzTargetVerifyUserAttributeSchema,
  type XAmzTargetVerifyUserAttribute,
} from "../models/xamz-target-verify-user-attribute.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Admin Add User To Group
   *
   * @remarks
   * Adds a user to a group. A user who is in a group can present a preferred-role claim to an
   * identity pool, and populates a cognito:groups claim to their access and identity tokens. Amazon
   * Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminAddUserToGroup2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminAddUserToGroup2(
    request: Operations.AdminAddUserToGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminAddUserToGroup2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminAddUserToGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminAddUserToGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminAddUserToGroup2Error,
      },
      options,
    );
  }

  /**
   * Admin Confirm Sign Up
   *
   * @remarks
   * Confirms user sign-up as an administrator. This request sets a user account active in a user
   * pool that requires confirmation of new user accounts before they can sign in. You can configure
   * your user pool to not send confirmation codes to new users and instead confirm them with this
   * API operation on the back end. Amazon Cognito evaluates Identity and Access Management (IAM)
   * policies in requests for this API operation. For this operation, you must use IAM credentials
   * to authorize requests, and you must grant yourself the corresponding IAM permission in a
   * policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools
   * API and user pool endpoints To configure your user pool to require administrative confirmation
   * of users, set AllowAdminCreateUserOnly to true in a CreateUserPool or UpdateUserPool request.
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminConfirmSignUp2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminConfirmSignUp2(
    request: Operations.AdminConfirmSignUp2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminConfirmSignUp2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminConfirmSignUp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminConfirmSignUpSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminConfirmSignUp2Error,
      },
      options,
    );
  }

  /**
   * Admin Create User
   *
   * @remarks
   * Creates a new user in the specified user pool. If MessageAction isn't set, the default is to
   * send a welcome message via email or phone (SMS). This message is based on a template that you
   * configured in your call to create or update a user pool. This template includes your custom
   * sign-up instructions and placeholders for user name and temporary password. Alternatively, you
   * can call AdminCreateUser with SUPPRESS for the MessageAction parameter, and Amazon Cognito
   * won't send any email. In either case, if the user has a password, they will be in the
   * FORCE_CHANGE_PASSWORD state until they sign in and set their password. Your invitation message
   * template must have the {####} password placeholder if your users have passwords. If your
   * template doesn't have this placeholder, Amazon Cognito doesn't deliver the invitation message.
   * In this case, you must update your message template and resend the password with a new
   * AdminCreateUser request with a MessageAction value of RESEND. This action might generate an SMS
   * text message. Starting June 1, 2021, US telecom carriers require you to register an origination
   * phone number before you can send SMS messages to US phone numbers. If you use SMS text mess
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminCreateUser2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminCreateUser2(
    request: Operations.AdminCreateUser2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminCreateUser2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminCreateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminCreateUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminCreateUser2Error,
      },
      options,
    );
  }

  /**
   * Admin Delete Software Token
   *
   * @remarks
   * Deletes a user's registered time-based one-time password (TOTP) multi-factor authentication
   * (MFA) factor, also known as a software token. After this operation, the user can no longer sign
   * in with TOTP MFA, and can register a new TOTP factor with AssociateSoftwareToken. Use this
   * operation when a user loses access to their TOTP-generating device, for example, a lost or
   * reset phone, and needs to register a new one. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminDeleteSoftwareTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDeleteSoftwareToken(
    request: Operations.AdminDeleteSoftwareTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminDeleteSoftwareTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminDeleteSoftwareToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminDeleteSoftwareTokenSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminDeleteSoftwareTokenError,
      },
      options,
    );
  }

  /**
   * Admin Delete User
   *
   * @remarks
   * Deletes a user profile in your user pool. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminDeleteUser2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDeleteUser2(
    request: Operations.AdminDeleteUser2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminDeleteUser2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminDeleteUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminDeleteUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminDeleteUser2Error,
      },
      options,
    );
  }

  /**
   * Admin Delete User Attributes
   *
   * @remarks
   * Deletes attribute values from a user. This operation doesn't affect tokens for existing user
   * sessions. The next ID token that the user receives will no longer have the deleted attributes.
   * Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminDeleteUserAttributes2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDeleteUserAttributes2(
    request: Operations.AdminDeleteUserAttributes2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminDeleteUserAttributes2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminDeleteUserAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminDeleteUserAttributesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminDeleteUserAttributes2Error,
      },
      options,
    );
  }

  /**
   * Admin Disable Provider For User
   *
   * @remarks
   * Prevents the user from signing in with the specified external (SAML or social) identity
   * provider (IdP). If the user that you want to deactivate is a Amazon Cognito user pools native
   * username + password user, they can't use their password to sign in. If the user to deactivate
   * is a linked external IdP user, any link between that user and an existing user is removed. When
   * the external user signs in again, and the user is no longer attached to the previously linked
   * DestinationUser, the user must create a new user account. The value of ProviderName must match
   * the name of a user pool IdP. To deactivate a local user, set ProviderName to Cognito and the
   * ProviderAttributeName to Cognito_Subject. The ProviderAttributeValue must be user's local
   * username. The ProviderAttributeName must always be Cognito_Subject for social IdPs. The
   * ProviderAttributeValue must always be the exact subject that was used when the user was
   * originally linked as a source user. For de-linking a SAML identity, there are two scenarios. If
   * the linked identity has not yet been used to sign in, the ProviderAttributeName and
   * ProviderAttributeValue must be the same values that were used for the SourceUser when the
   * identities
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminDisableProviderForUser2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDisableProviderForUser2(
    request: Operations.AdminDisableProviderForUser2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminDisableProviderForUser2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminDisableProviderForUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminDisableProviderForUserSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminDisableProviderForUser2Error,
      },
      options,
    );
  }

  /**
   * Admin Disable User
   *
   * @remarks
   * Deactivates a user profile and revokes all access tokens for the user. A deactivated user can't
   * sign in, but still appears in the responses to ListUsers API requests. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminDisableUser2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDisableUser2(
    request: Operations.AdminDisableUser2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminDisableUser2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminDisableUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminDisableUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminDisableUser2Error,
      },
      options,
    );
  }

  /**
   * Admin Enable User
   *
   * @remarks
   * Activates sign-in for a user profile that previously had sign-in access disabled. Amazon
   * Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminEnableUser2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminEnableUser2(
    request: Operations.AdminEnableUser2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminEnableUser2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminEnableUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminEnableUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminEnableUser2Error,
      },
      options,
    );
  }

  /**
   * Admin Forget Device
   *
   * @remarks
   * Forgets, or deletes, a remembered device from a user's profile. After you forget the device,
   * the user can no longer complete device authentication with that device and when applicable,
   * must submit MFA codes again. For more information, see Working with devices. Amazon Cognito
   * evaluates Identity and Access Management (IAM) policies in requests for this API operation. For
   * this operation, you must use IAM credentials to authorize requests, and you must grant yourself
   * the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API
   * Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminForgetDevice2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminForgetDevice2(
    request: Operations.AdminForgetDevice2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminForgetDevice2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminForgetDevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminForgetDeviceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminForgetDevice2Error,
      },
      options,
    );
  }

  /**
   * Admin Get Device
   *
   * @remarks
   * Given the device key, returns details for a user's device. For more information, see Working
   * with devices. Amazon Cognito evaluates Identity and Access Management (IAM) policies in
   * requests for this API operation. For this operation, you must use IAM credentials to authorize
   * requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more
   * Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool
   * endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminGetDevice2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminGetDevice2(
    request: Operations.AdminGetDevice2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminGetDevice2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminGetDevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminGetDeviceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminGetDevice2Error,
      },
      options,
    );
  }

  /**
   * Admin Get User
   *
   * @remarks
   * Given a username, returns details about a user profile in a user pool. You can specify alias
   * attributes in the Username request parameter. This operation contributes to your monthly active
   * user (MAU) count for the purpose of billing. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminGetUser2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminGetUser2(
    request: Operations.AdminGetUser2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminGetUser2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminGetUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminGetUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminGetUser2Error,
      },
      options,
    );
  }

  /**
   * Admin Get User Auth Factors
   *
   * @remarks
   * Lists the authentication options for a user in a user pool. Returns the following: The user's
   * multi-factor authentication (MFA) preferences. The user's options for choice-based
   * authentication with the USER_AUTH flow. Amazon Cognito evaluates Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you must use IAM
   * credentials to authorize requests, and you must grant yourself the corresponding IAM permission
   * in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user
   * pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminGetUserAuthFactorsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminGetUserAuthFactors(
    request: Operations.AdminGetUserAuthFactorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminGetUserAuthFactorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminGetUserAuthFactors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminGetUserAuthFactorsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminGetUserAuthFactorsError,
      },
      options,
    );
  }

  /**
   * Admin Initiate Auth
   *
   * @remarks
   * Starts sign-in for applications with a server-side component, for example a traditional web
   * application. This operation specifies the authentication flow that you'd like to begin. The
   * authentication flow that you specify must be supported in your app client configuration. For
   * more information about authentication flows, see Authentication flows. This action might
   * generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to
   * register an origination phone number before you can send SMS messages to US phone numbers. If
   * you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon
   * Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito
   * users who must receive SMS messages might not be able to sign up, activate their accounts, or
   * sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon Web
   * Services service, Amazon Simple Notification Service might place your account in the SMS
   * sandbox. In sandbox mode , you can send messages only to verified phone numbers. After you test
   * your app while in the sandbox environment, you can move out of the sandbox and into production.
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminInitiateAuth2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminInitiateAuth2(
    request: Operations.AdminInitiateAuth2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminInitiateAuth2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminInitiateAuth"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminInitiateAuthSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminInitiateAuth2Error,
      },
      options,
    );
  }

  /**
   * Admin Link Provider For User
   *
   * @remarks
   * Links an existing user account in a user pool, or DestinationUser, to an identity from an
   * external IdP, or SourceUser, based on a specified attribute name and value from the external
   * IdP. This operation connects a local user profile with a user identity who hasn't yet signed in
   * from their third-party IdP. When the user signs in with their IdP, they get access-control
   * configuration from the local user profile. Linked local users can also sign in with SDK-based
   * API operations like InitiateAuth after they sign in at least once through their IdP. For more
   * information, see Linking federated users. The maximum number of federated identities linked to
   * a user is five. Because this API allows a user with an external federated identity to sign in
   * as a local user, it is critical that it only be used with external IdPs and linked attributes
   * that you trust. Amazon Cognito evaluates Identity and Access Management (IAM) policies in
   * requests for this API operation. For this operation, you must use IAM credentials to authorize
   * requests, and you must grant yourself the corresponding IAM permission in a policy. Learn more
   * Signing Amazon Web Services API Requests Using the Amazon Cognito user pools AP
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminLinkProviderForUser2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminLinkProviderForUser2(
    request: Operations.AdminLinkProviderForUser2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminLinkProviderForUser2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminLinkProviderForUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminLinkProviderForUserSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminLinkProviderForUser2Error,
      },
      options,
    );
  }

  /**
   * Admin List Devices
   *
   * @remarks
   * Lists a user's registered devices. Remembered devices are used in authentication services where
   * you offer a "Remember me" option for users who you want to permit to sign in without MFA from a
   * trusted device. Users can bypass MFA while your application performs device SRP authentication
   * on the back end. For more information, see Working with devices. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminListDevices2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminListDevices2(
    request: Operations.AdminListDevices2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminListDevices2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminListDevices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminListDevicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminListDevices2Error,
      },
      options,
    );
  }

  /**
   * Admin List Groups For User
   *
   * @remarks
   * Lists the groups that a user belongs to. User pool groups are identifiers that you can
   * reference from the contents of ID and access tokens, and set preferred IAM roles for
   * identity-pool authentication. For more information, see Adding groups to a user pool. Amazon
   * Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminListGroupsForUser2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminListGroupsForUser2(
    request: Operations.AdminListGroupsForUser2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminListGroupsForUser2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminListGroupsForUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminListGroupsForUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminListGroupsForUser2Error,
      },
      options,
    );
  }

  /**
   * Admin List User Auth Events
   *
   * @remarks
   * Requests a history of user activity and any risks detected as part of Amazon Cognito threat
   * protection. For more information, see Viewing user event history. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminListUserAuthEvents2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminListUserAuthEvents2(
    request: Operations.AdminListUserAuthEvents2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminListUserAuthEvents2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminListUserAuthEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminListUserAuthEventsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminListUserAuthEvents2Error,
      },
      options,
    );
  }

  /**
   * Admin List User Sessions
   *
   * @remarks
   * Lists the active sessions for a specified user as an administrator. The response includes both
   * token sessions and SSO sessions. Only active sessions are returned; revoked and expired
   * sessions aren't included. Amazon Cognito returns all of a user's sessions in a single page of
   * up to 125 sessions. The results are eventually consistent, and new sessions are typically
   * included within a few seconds.
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminListUserSessionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminListUserSessions(
    request: Operations.AdminListUserSessionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminListUserSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminListUserSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminListUserSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminListUserSessionsError,
      },
      options,
    );
  }

  /**
   * Admin Remove User From Group
   *
   * @remarks
   * Given a username and a group name, removes them from the group. User pool groups are
   * identifiers that you can reference from the contents of ID and access tokens, and set preferred
   * IAM roles for identity-pool authentication. For more information, see Adding groups to a user
   * pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for
   * this API operation. For this operation, you must use IAM credentials to authorize requests, and
   * you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon
   * Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminRemoveUserFromGroup2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminRemoveUserFromGroup2(
    request: Operations.AdminRemoveUserFromGroup2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminRemoveUserFromGroup2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminRemoveUserFromGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminRemoveUserFromGroupSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminRemoveUserFromGroup2Error,
      },
      options,
    );
  }

  /**
   * Admin Reset User Password
   *
   * @remarks
   * Begins the password reset process. Sets the requested user’s account into a RESET_REQUIRED
   * status, and sends them a password-reset code. Your user pool also sends the user a notification
   * with a reset code and the information that their password has been reset. At sign-in, your
   * application or the managed login session receives a challenge to complete the reset by
   * confirming the code and setting a new password. To use this API operation, your user pool must
   * have self-service account recovery configured. This action might generate an SMS text message.
   * Starting June 1, 2021, US telecom carriers require you to register an origination phone number
   * before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon
   * Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the
   * registered number automatically. Otherwise, Amazon Cognito users who must receive SMS messages
   * might not be able to sign up, activate their accounts, or sign in. If you have never used SMS
   * text messages with Amazon Cognito or any other Amazon Web Services service, Amazon Simple
   * Notification Service might place your account in the SMS sandbox. In sandbox mode , you ca
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminResetUserPassword2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminResetUserPassword2(
    request: Operations.AdminResetUserPassword2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminResetUserPassword2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminResetUserPassword"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminResetUserPasswordSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminResetUserPassword2Error,
      },
      options,
    );
  }

  /**
   * Admin Respond To Auth Challenge
   *
   * @remarks
   * Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for
   * device authentication that bypasses MFA, or for a custom authentication challenge. An
   * AdminRespondToAuthChallenge API request provides the answer to that challenge, like a code or a
   * secure remote password (SRP). The parameters of a response to an authentication challenge vary
   * with the type of challenge. For more information about custom authentication challenges, see
   * Custom authentication challenge Lambda triggers. This action might generate an SMS text
   * message. Starting June 1, 2021, US telecom carriers require you to register an origination
   * phone number before you can send SMS messages to US phone numbers. If you use SMS text messages
   * in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses
   * the registered number automatically. Otherwise, Amazon Cognito users who must receive SMS
   * messages might not be able to sign up, activate their accounts, or sign in. If you have never
   * used SMS text messages with Amazon Cognito or any other Amazon Web Services service, Amazon
   * Simple Notification Service might place your account in the SMS sandbox. In sandbox mode , yo
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminRespondToAuthChallenge2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminRespondToAuthChallenge2(
    request: Operations.AdminRespondToAuthChallenge2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminRespondToAuthChallenge2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminRespondToAuthChallenge"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminRespondToAuthChallengeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminRespondToAuthChallenge2Error,
      },
      options,
    );
  }

  /**
   * Admin Revoke User Session
   *
   * @remarks
   * Revokes a specific user session as an administrator. Amazon Cognito revokes all refresh and
   * access tokens that are associated with the session and deletes the session record. You can
   * revoke either a token session or an SSO session, and you can optionally cascade the revocation
   * to linked sessions.
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminRevokeUserSessionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminRevokeUserSession(
    request: Operations.AdminRevokeUserSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminRevokeUserSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminRevokeUserSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminRevokeUserSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminRevokeUserSessionError,
      },
      options,
    );
  }

  /**
   * Admin Set User MFAPreference
   *
   * @remarks
   * Sets the user's multi-factor authentication (MFA) preference, including which MFA options are
   * activated, and if any are preferred. Only one factor can be set as preferred. The preferred MFA
   * factor will be used to authenticate a user if multiple factors are activated. If multiple
   * options are activated and no preference is set, a challenge to choose an MFA option will be
   * returned during sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies
   * in requests for this API operation. For this operation, you must use IAM credentials to
   * authorize requests, and you must grant yourself the corresponding IAM permission in a policy.
   * Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and
   * user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminSetUserMfaPreference2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminSetUserMfaPreference2(
    request: Operations.AdminSetUserMfaPreference2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminSetUserMfaPreference2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminSetUserMFAPreference"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminSetUserMfaPreferenceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminSetUserMfaPreference2Error,
      },
      options,
    );
  }

  /**
   * Admin Set User Password
   *
   * @remarks
   * Sets the specified user's password in a user pool. This operation administratively sets a
   * temporary or permanent password for a user. With this operation, you can bypass self-service
   * password changes and permit immediate sign-in with the password that you set. To do this, set
   * Permanent to true. You can also set a new temporary password in this request, send it to a
   * user, and require them to choose a new password on their next sign-in. To do this, set
   * Permanent to false. If the password is temporary, the user's Status becomes
   * FORCE_CHANGE_PASSWORD. When the user next tries to sign in, the InitiateAuth or
   * AdminInitiateAuth response includes the NEW_PASSWORD_REQUIRED challenge. If the user doesn't
   * sign in before the temporary password expires, they can no longer sign in and you must repeat
   * this operation to set a temporary or permanent password for them. After the user sets a new
   * password, or if you set a permanent password, their status becomes Confirmed.
   * AdminSetUserPassword can set a password for the user profile that Amazon Cognito creates for
   * third-party federated users. When you set a password, the federated user's status changes from
   * EXTERNAL_PROVIDER to CONFIRMED. A user in th
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminSetUserPassword2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminSetUserPassword2(
    request: Operations.AdminSetUserPassword2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminSetUserPassword2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminSetUserPassword"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminSetUserPasswordSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminSetUserPassword2Error,
      },
      options,
    );
  }

  /**
   * Admin Set User Settings
   *
   * @remarks
   * This action is no longer supported. You can use it to configure only SMS MFA. You can't use it
   * to configure time-based one-time password (TOTP) software token MFA. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminSetUserSettings2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminSetUserSettings2(
    request: Operations.AdminSetUserSettings2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminSetUserSettings2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminSetUserSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminSetUserSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminSetUserSettings2Error,
      },
      options,
    );
  }

  /**
   * Admin Update Auth Event Feedback
   *
   * @remarks
   * Provides the feedback for an authentication event generated by threat protection features. Your
   * response indicates that you think that the event either was from a valid user or was an
   * unwanted authentication attempt. This feedback improves the risk evaluation decision for the
   * user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool
   * must be on the Plus tier. To train the threat-protection model to recognize trusted and
   * untrusted sign-in characteristics, configure threat protection in audit-only mode and provide a
   * mechanism for users or administrators to submit feedback. Your feedback can tell Amazon Cognito
   * that a risk rating was assigned at a level you don't agree with. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminUpdateAuthEventFeedback2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminUpdateAuthEventFeedback2(
    request: Operations.AdminUpdateAuthEventFeedback2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminUpdateAuthEventFeedback2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminUpdateAuthEventFeedback"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminUpdateAuthEventFeedbackSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminUpdateAuthEventFeedback2Error,
      },
      options,
    );
  }

  /**
   * Admin Update Device Status
   *
   * @remarks
   * Updates the status of a user's device so that it is marked as remembered or not remembered for
   * the purpose of device authentication. Device authentication is a "remember me" mechanism that
   * silently completes sign-in from trusted devices with a device key instead of a user-provided
   * MFA code. This operation changes the status of a device without deleting it, so you can enable
   * it again later. For more information about device authentication, see Working with devices.
   * Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminUpdateDeviceStatus2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminUpdateDeviceStatus2(
    request: Operations.AdminUpdateDeviceStatus2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminUpdateDeviceStatus2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminUpdateDeviceStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminUpdateDeviceStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminUpdateDeviceStatus2Error,
      },
      options,
    );
  }

  /**
   * Admin Update User Attributes
   *
   * @remarks
   * Updates the specified user's attributes. To delete an attribute from your user, submit the
   * attribute in your API request with a blank value. For custom attributes, you must add a custom:
   * prefix to the attribute name, for example custom:department. This operation can set a user's
   * email address or phone number as verified and permit immediate sign-in in user pools that
   * require verification of these attributes. To do this, set the email_verified or
   * phone_number_verified attribute to true. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints This action might generate an SMS text message.
   * Starting June 1, 2021, US telecom carriers require you to register an origination phone number
   * before you can send SMS messages to US phone numbers. If you use SMS text messages in Amazon
   * Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses the
   * registered numbe
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminUpdateUserAttributes2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminUpdateUserAttributes2(
    request: Operations.AdminUpdateUserAttributes2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminUpdateUserAttributes2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminUpdateUserAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAdminUpdateUserAttributesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminUpdateUserAttributes2Error,
      },
      options,
    );
  }

  /**
   * Admin User Global Sign Out
   *
   * @remarks
   * Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call
   * this operation with your administrative credentials when your user signs out of your app. This
   * results in the following behavior. Amazon Cognito no longer accepts token-authorized user
   * operations that you authorize with a signed-out user's access tokens. For more information, see
   * Using the Amazon Cognito user pools API and user pool endpoints. Amazon Cognito returns an
   * Access Token has been revoked error when your app attempts to authorize a user pools API
   * request with a revoked access token that contains the scope aws.cognito.signin.user.admin.
   * Amazon Cognito no longer accepts a signed-out user's ID token in a GetId request to an identity
   * pool with ServerSideTokenCheck enabled for its user pool IdP configuration in
   * CognitoIdentityProvider. Amazon Cognito no longer accepts a signed-out user's refresh tokens in
   * refresh requests. Other requests might be valid until your user's token expires. This operation
   * doesn't clear the managed login session cookie. To clear the session for a user who signed in
   * with managed login or the classic hosted UI, direct their browser session to the logout endp
   *
   * @returns Success
   *
   * @throws {@link Operations.AdminUserGlobalSignOut2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminUserGlobalSignOut2(
    request: Operations.AdminUserGlobalSignOut2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AdminUserGlobalSignOut2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AdminUserGlobalSignOut"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAdminUserGlobalSignOutSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AdminUserGlobalSignOut2Error,
      },
      options,
    );
  }

  /**
   * Bulk Publish
   *
   * @remarks
   * Initiates a bulk publish of all existing datasets for an Identity Pool to the configured
   * stream. Customers are limited to one successful bulk publish per 24 hours. Bulk publish is an
   * asynchronous request, customers can see the status of the request via the GetBulkPublishDetails
   * operation.This API can only be called with developer credentials. You cannot call this API with
   * the temporary user credentials provided by Cognito Identity.
   *
   * @returns Success
   *
   * @throws {@link Operations.BulkPublishError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  bulkPublish(
    request: Operations.BulkPublishRequest,
    options?: RequestOptions,
  ): ApiPromise<BulkPublishResponse, Operations.BulkPublishError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/bulkpublish",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: bulkPublishResponseSchema },
        errorFactory: Operations.BulkPublishError,
      },
      options,
    );
  }

  /**
   * Change Password
   *
   * @remarks
   * Changes the password for the currently signed-in user. Authorize this action with a signed-in
   * user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito
   * doesn't evaluate Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you can't use IAM credentials to authorize requests, and you
   * can't grant IAM permissions in policies. For more information about authorization models in
   * Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.ChangePassword2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  changePassword2(
    request: Operations.ChangePassword2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ChangePassword2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ChangePassword"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetChangePasswordSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ChangePassword2Error,
      },
      options,
    );
  }

  /**
   * Complete Web Authn Registration
   *
   * @remarks
   * Completes registration of a passkey authenticator for the currently signed-in user. Authorize
   * this action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin.
   *
   * @returns Success
   *
   * @throws {@link Operations.CompleteWebAuthnRegistrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  completeWebAuthnRegistration(
    request: Operations.CompleteWebAuthnRegistrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CompleteWebAuthnRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CompleteWebAuthnRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCompleteWebAuthnRegistrationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CompleteWebAuthnRegistrationError,
      },
      options,
    );
  }

  /**
   * Confirm Device
   *
   * @remarks
   * Confirms a device that a user wants to remember. A remembered device is a "Remember me on this
   * device" option for user pools that perform authentication with the device key of a trusted
   * device in the back end, instead of a user-provided MFA code. For more information about device
   * authentication, see Working with user devices in your user pool. Authorize this action with a
   * signed-in user's access token. It must include the scope aws.cognito.signin.user.admin. Amazon
   * Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you can't use IAM credentials to authorize requests, and you
   * can't grant IAM permissions in policies. For more information about authorization models in
   * Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.ConfirmDevice2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmDevice2(
    request: Operations.ConfirmDevice2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ConfirmDevice2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ConfirmDevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetConfirmDeviceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ConfirmDevice2Error,
      },
      options,
    );
  }

  /**
   * Confirm Forgot Password
   *
   * @remarks
   * This public API operation accepts a confirmation code that Amazon Cognito sent to a user and
   * accepts a new password for that user. Amazon Cognito doesn't evaluate Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you can't use
   * IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For
   * more information about authorization models in Amazon Cognito, see Using the Amazon Cognito
   * user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.ConfirmForgotPassword2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmForgotPassword2(
    request: Operations.ConfirmForgotPassword2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ConfirmForgotPassword2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ConfirmForgotPassword"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetConfirmForgotPasswordSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ConfirmForgotPassword2Error,
      },
      options,
    );
  }

  /**
   * Confirm Sign Up
   *
   * @remarks
   * Confirms the account of a new user. This public API operation submits a code that Amazon
   * Cognito sent to your user when they signed up in your user pool. After your user enters their
   * code, they confirm ownership of the email address or phone number that they provided, and their
   * user account becomes active. Depending on your user pool configuration, your users will receive
   * their confirmation code in an email or SMS message. Local users who signed up in your user pool
   * are the only type of user who can confirm sign-up with a code. Users who federate through an
   * external identity provider (IdP) have already been confirmed by their IdP. Amazon Cognito
   * doesn't evaluate Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you can't use IAM credentials to authorize requests, and you
   * can't grant IAM permissions in policies. For more information about authorization models in
   * Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.ConfirmSignUp2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmSignUp2(
    request: Operations.ConfirmSignUp2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ConfirmSignUp2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ConfirmSignUp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetConfirmSignUpSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ConfirmSignUp2Error,
      },
      options,
    );
  }

  /**
   * Delete Web Authn Credential
   *
   * @remarks
   * Deletes a registered passkey, or WebAuthn, authenticator for the currently signed-in user.
   * Authorize this action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you can't use IAM
   * credentials to authorize requests, and you can't grant IAM permissions in policies. For more
   * information about authorization models in Amazon Cognito, see Using the Amazon Cognito user
   * pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteWebAuthnCredentialError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWebAuthnCredential(
    request: Operations.DeleteWebAuthnCredentialRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeleteWebAuthnCredentialError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteWebAuthnCredential"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteWebAuthnCredentialSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeleteWebAuthnCredentialError,
      },
      options,
    );
  }

  /**
   * Describe Identity Pool Usage
   *
   * @remarks
   * Gets usage details (for example, data storage) about a particular identity pool. This API can
   * only be called with developer credentials. You cannot call this API with the temporary user
   * credentials provided by Cognito Identity. DescribeIdentityPoolUsage The following examples have
   * been edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID:
   * 8dc0e749-c8cd-48bd-8520-da6be00d528b X-AMZ-TARGET:
   * com.amazonaws.cognito.sync.model.AWSCognitoSyncService.DescribeIdentityPoolUsage HOST:
   * cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T205737Z AUTHORIZATION:
   * AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#DescribeIdentityPoolUsage", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "IDENTITY_POOL_ID" } } 1.1 200 OK x-amzn-requestid: 8dc0e749-c8cd-48bd-8520-da6be00d528b
   * content-type: application/json content-length: 271 date: Tue, 11 Nov 2014 20:57:37 GMT {
   * "Output": { "__type": "com.amazonaws.cognito.sync.model#DescribeIdentityPoolUsageResponse",
   * "IdentityPoolUsage": { "DataStorage": 0,
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeIdentityPoolUsageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIdentityPoolUsage(
    request: Operations.DescribeIdentityPoolUsageRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeIdentityPoolUsageResponse, Operations.DescribeIdentityPoolUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeIdentityPoolUsageResponseSchema },
        errorFactory: Operations.DescribeIdentityPoolUsageError,
      },
      options,
    );
  }

  /**
   * Describe Identity Usage
   *
   * @remarks
   * Gets usage information for an identity, including number of datasets and data usage. This API
   * can be called with temporary user credentials provided by Cognito Identity or with developer
   * credentials. DescribeIdentityUsage The following examples have been edited for readability.
   * POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID:
   * 33f9b4e4-a177-4aad-a3bb-6edb7980b283 X-AMZ-TARGET:
   * com.amazonaws.cognito.sync.model.AWSCognitoSyncService.DescribeIdentityUsage HOST:
   * cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T215129Z AUTHORIZATION:
   * AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#DescribeIdentityUsage", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "IDENTITY_POOL_ID", "IdentityId": "IDENTITY_ID" } } 1.1 200 OK x-amzn-requestid:
   * 33f9b4e4-a177-4aad-a3bb-6edb7980b283 content-type: application/json content-length: 318 date:
   * Tue, 11 Nov 2014 21:51:29 GMT { "Output": { "__type":
   * "com.amazonaws.cognito.sync.model#DescribeIdentityUsageResponse", "IdentityUsage": {
   * "DataStorage": 16, "DatasetCount": 1,
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeIdentityUsageError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIdentityUsage(
    request: Operations.DescribeIdentityUsageRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeIdentityUsageResponse, Operations.DescribeIdentityUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identities/{IdentityId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeIdentityUsageResponseSchema },
        errorFactory: Operations.DescribeIdentityUsageError,
      },
      options,
    );
  }

  /**
   * Forget Device
   *
   * @remarks
   * Given a device key, deletes a remembered device as the currently signed-in user. For more
   * information about device authentication, see Working with user devices in your user pool.
   * Authorize this action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you can't use IAM
   * credentials to authorize requests, and you can't grant IAM permissions in policies. For more
   * information about authorization models in Amazon Cognito, see Using the Amazon Cognito user
   * pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.ForgetDevice2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  forgetDevice2(
    request: Operations.ForgetDevice2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ForgetDevice2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ForgetDevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetForgetDeviceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ForgetDevice2Error,
      },
      options,
    );
  }

  /**
   * Forgot Password
   *
   * @remarks
   * Sends a password-reset confirmation code to the email address or phone number of the requested
   * username. The message delivery method is determined by the user's available attributes and the
   * AccountRecoverySetting configuration of the user pool. For the Username parameter, you can use
   * the username or an email, phone, or preferred username alias. If neither a verified phone
   * number nor a verified email exists, Amazon Cognito responds with an InvalidParameterException
   * error . If your app client has a client secret and you don't provide a SECRET_HASH parameter,
   * this API returns NotAuthorizedException. Amazon Cognito doesn't evaluate Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you can't use
   * IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For
   * more information about authorization models in Amazon Cognito, see Using the Amazon Cognito
   * user pools API and user pool endpoints. This action might generate an SMS text message.
   * Starting June 1, 2021, US telecom carriers require you to register an origination phone number
   * before you can send SMS messages to US phone numbers. If you use SMS text message
   *
   * @returns Success
   *
   * @throws {@link Operations.ForgotPassword2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  forgotPassword2(
    request: Operations.ForgotPassword2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ForgotPassword2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ForgotPassword"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetForgotPasswordSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ForgotPassword2Error,
      },
      options,
    );
  }

  /**
   * Get Bulk Publish Details
   *
   * @remarks
   * Get the status of the last BulkPublish operation for an identity pool.This API can only be
   * called with developer credentials. You cannot call this API with the temporary user credentials
   * provided by Cognito Identity.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBulkPublishDetailsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBulkPublishDetails(
    request: Operations.GetBulkPublishDetailsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBulkPublishDetailsResponse, Operations.GetBulkPublishDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/getBulkPublishDetails",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBulkPublishDetailsResponseSchema },
        errorFactory: Operations.GetBulkPublishDetailsError,
      },
      options,
    );
  }

  /**
   * Get Client Token
   *
   * @remarks
   * Issues an access token for machine-to-machine (M2M) authorization. Your app client provides its
   * client ID and secret, and receives an access token that authorizes requests to your resource
   * servers. To use this operation, you must configure the app client with a client secret and
   * enable the ALLOW_CLIENT_TOKEN_AUTH authentication flow. The ALLOW_CLIENT_TOKEN_AUTH flow is
   * mutually exclusive with user authentication flows. It must be the only authentication flow that
   * you configure for the app client. For more information, see Scopes, M2M, and resource servers.
   * Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for
   * this API operation. For this operation, you can't use IAM credentials to authorize requests,
   * and you can't grant IAM permissions in policies. For more information about authorization
   * models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetClientTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getClientToken(
    request: Operations.GetClientTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetClientTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetClientToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetClientTokenSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetClientTokenError,
      },
      options,
    );
  }

  /**
   * Get Cognito Events
   *
   * @remarks
   * Gets the events and the corresponding Lambda functions associated with an identity pool.This
   * API can only be called with developer credentials. You cannot call this API with the temporary
   * user credentials provided by Cognito Identity.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCognitoEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCognitoEvents(
    request: Operations.GetCognitoEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCognitoEventsResponse, Operations.GetCognitoEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/events",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCognitoEventsResponseSchema },
        errorFactory: Operations.GetCognitoEventsError,
      },
      options,
    );
  }

  /**
   * Get Identity Pool Configuration
   *
   * @remarks
   * Gets the configuration settings of an identity pool.This API can only be called with developer
   * credentials. You cannot call this API with the temporary user credentials provided by Cognito
   * Identity. GetIdentityPoolConfiguration The following examples have been edited for readability.
   * POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID:
   * b1cfdd4b-f620-4fe4-be0f-02024a1d33da X-AMZ-TARGET:
   * com.amazonaws.cognito.sync.model.AWSCognitoSyncService.GetIdentityPoolConfiguration HOST:
   * cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T195722Z AUTHORIZATION:
   * AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#GetIdentityPoolConfiguration", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "ID_POOL_ID" } } 1.1 200 OK x-amzn-requestid: b1cfdd4b-f620-4fe4-be0f-02024a1d33da date: Sat,
   * 04 Oct 2014 19:57:22 GMT content-type: application/json content-length: 332 { "Output": {
   * "__type": "com.amazonaws.cognito.sync.model#GetIdentityPoolConfigurationResponse",
   * "IdentityPoolId": "ID_POOL_ID", "PushSync": { "ApplicationArns": ["PLA
   *
   * @returns Success
   *
   * @throws {@link Operations.GetIdentityPoolConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIdentityPoolConfiguration(
    request: Operations.GetIdentityPoolConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIdentityPoolConfigurationResponse, Operations.GetIdentityPoolConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/configuration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIdentityPoolConfigurationResponseSchema },
        errorFactory: Operations.GetIdentityPoolConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Provisioned Limit
   *
   * @remarks
   * Returns the current provisioned limit for a specific API category. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.GetProvisionedLimitError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProvisionedLimit(
    request: Operations.GetProvisionedLimitRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetProvisionedLimitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetProvisionedLimit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetProvisionedLimitSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetProvisionedLimitError,
      },
      options,
    );
  }

  /**
   * Get Tokens From Refresh Token
   *
   * @remarks
   * Given a refresh token, issues new ID, access, and optionally refresh tokens for the user who
   * owns the submitted token. This operation issues a new refresh token and invalidates the
   * original refresh token after an optional grace period when refresh token rotation is enabled.
   * If refresh token rotation is disabled, issues new ID and access tokens only.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTokensFromRefreshTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTokensFromRefreshToken(
    request: Operations.GetTokensFromRefreshTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTokensFromRefreshTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetTokensFromRefreshToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetTokensFromRefreshTokenSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTokensFromRefreshTokenError,
      },
      options,
    );
  }

  /**
   * Get User Auth Factors
   *
   * @remarks
   * Lists the authentication options for the currently signed-in user. Returns the following: The
   * user's multi-factor authentication (MFA) preferences. The user's options for choice-based
   * authentication with the USER_AUTH flow. Authorize this action with a signed-in user's access
   * token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you can't use IAM credentials to authorize requests, and you can't grant IAM
   * permissions in policies. For more information about authorization models in Amazon Cognito, see
   * Using the Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetUserAuthFactorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserAuthFactors(
    request: Operations.GetUserAuthFactorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetUserAuthFactorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetUserAuthFactors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetUserAuthFactorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetUserAuthFactorsError,
      },
      options,
    );
  }

  /**
   * Get User Pool Client Session Configuration
   *
   * @remarks
   * Retrieves the session configuration for a user pool app client. If you have never called
   * SetUserPoolClientSessionConfiguration for the app client, this operation returns the default
   * SSO session maximum validity of 60 minutes.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetUserPoolClientSessionConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserPoolClientSessionConfiguration(
    request: Operations.GetUserPoolClientSessionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetUserPoolClientSessionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetUserPoolClientSessionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetUserPoolClientSessionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetUserPoolClientSessionConfigurationError,
      },
      options,
    );
  }

  /**
   * Get User Pool Session Configuration
   *
   * @remarks
   * Retrieves the session tracking configuration for a user pool, including whether session
   * tracking is enabled and the pool-wide maximum number of active token sessions for each user. If
   * you have never called SetUserPoolSessionConfiguration for the user pool, this operation returns
   * the default values: UserSessionTracking as DISABLED and a MaxPerUser value of 20.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetUserPoolSessionConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserPoolSessionConfiguration(
    request: Operations.GetUserPoolSessionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetUserPoolSessionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetUserPoolSessionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetUserPoolSessionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetUserPoolSessionConfigurationError,
      },
      options,
    );
  }

  /**
   * Global Sign Out
   *
   * @remarks
   * Invalidates the identity, access, and refresh tokens that Amazon Cognito issued to a user. Call
   * this operation when your user signs out of your app. This results in the following behavior.
   * Amazon Cognito no longer accepts token-authorized user operations that you authorize with a
   * signed-out user's access tokens. For more information, see Using the Amazon Cognito user pools
   * API and user pool endpoints. Amazon Cognito returns an Access Token has been revoked error when
   * your app attempts to authorize a user pools API request with a revoked access token that
   * contains the scope aws.cognito.signin.user.admin. Amazon Cognito no longer accepts a signed-out
   * user's ID token in a GetId request to an identity pool with ServerSideTokenCheck enabled for
   * its user pool IdP configuration in CognitoIdentityProvider. Amazon Cognito no longer accepts a
   * signed-out user's refresh tokens in refresh requests. Other requests might be valid until your
   * user's token expires. This operation doesn't clear the managed login session cookie. To clear
   * the session for a user who signed in with managed login or the classic hosted UI, direct their
   * browser session to the logout endpoint. Authorize this action with a si
   *
   * @returns Success
   *
   * @throws {@link Operations.GlobalSignOut2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  globalSignOut2(
    request: Operations.GlobalSignOut2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GlobalSignOut2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GlobalSignOut"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGlobalSignOutSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GlobalSignOut2Error,
      },
      options,
    );
  }

  /**
   * Initiate Auth
   *
   * @remarks
   * Declares an authentication flow and initiates sign-in for a user in the Amazon Cognito user
   * directory. Amazon Cognito might respond with an additional challenge or an AuthenticationResult
   * that contains the outcome of a successful authentication. You can't sign in a user with a
   * federated IdP with InitiateAuth. For more information, see Authentication. Amazon Cognito
   * doesn't evaluate Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you can't use IAM credentials to authorize requests, and you
   * can't grant IAM permissions in policies. For more information about authorization models in
   * Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. This
   * action might generate an SMS text message. Starting June 1, 2021, US telecom carriers require
   * you to register an origination phone number before you can send SMS messages to US phone
   * numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number with
   * Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon
   * Cognito users who must receive SMS messages might not be able to sign up, activate their
   * accounts, o
   *
   * @returns Success
   *
   * @throws {@link Operations.InitiateAuth2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  initiateAuth2(
    request: Operations.InitiateAuth2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.InitiateAuth2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#InitiateAuth"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetInitiateAuthSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.InitiateAuth2Error,
      },
      options,
    );
  }

  /**
   * List Identity Pool Usage
   *
   * @remarks
   * Gets a list of identity pools registered with Cognito. ListIdentityPoolUsage can only be called
   * with developer credentials. You cannot make this API call with the temporary user credentials
   * provided by Cognito Identity. ListIdentityPoolUsage The following examples have been edited for
   * readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID:
   * 9be7c425-ef05-48c0-aef3-9f0ff2fe17d3 X-AMZ-TARGET:
   * com.amazonaws.cognito.sync.model.AWSCognitoSyncService.ListIdentityPoolUsage HOST:
   * cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T211414Z AUTHORIZATION:
   * AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#ListIdentityPoolUsage", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "MaxResults": "2" } } 1.1
   * 200 OK x-amzn-requestid: 9be7c425-ef05-48c0-aef3-9f0ff2fe17d3 content-type: application/json
   * content-length: 519 date: Tue, 11 Nov 2014 21:14:14 GMT { "Output": { "__type":
   * "com.amazonaws.cognito.sync.model#ListIdentityPoolUsageResponse", "Count": 2,
   * "IdentityPoolUsages": [ { "DataStorage": 0, "IdentityPoolId": "IDENTITY_
   *
   * @returns Success
   *
   * @throws {@link Operations.ListIdentityPoolUsageError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIdentityPoolUsage(
    request: Operations.ListIdentityPoolUsageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListIdentityPoolUsageResponse, Operations.ListIdentityPoolUsageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi("/identitypools"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIdentityPoolUsageResponseSchema },
        errorFactory: Operations.ListIdentityPoolUsageError,
      },
      options,
    );
  }

  /**
   * List Records
   *
   * @remarks
   * Gets paginated records, optionally changed after a particular sync count for a dataset and
   * identity. With Amazon Cognito Sync, each identity has access only to its own data. Thus, the
   * credentials used to make this API call need to have access to the identity data. ListRecords
   * can be called with temporary user credentials provided by Cognito Identity or with developer
   * credentials. You should use Cognito Identity credentials to make this API call. ListRecords The
   * following examples have been edited for readability. POST / HTTP/1.1 CONTENT-TYPE:
   * application/json X-AMZN-REQUESTID: b3d2e31e-d6b7-4612-8e84-c9ba288dab5d X-AMZ-TARGET:
   * com.amazonaws.cognito.sync.model.AWSCognitoSyncService.ListRecords HOST:
   * cognito-sync.us-east-1.amazonaws.com:443 X-AMZ-DATE: 20141111T183230Z AUTHORIZATION:
   * AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#ListRecords", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "IDENTITY_POOL_ID", "IdentityId": "IDENTITY_ID", "DatasetName": "newDataSet" } } 1.1 200 OK
   * x-amzn-requestid: b3d2e31e-d6b7-4612-8e
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRecordsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRecords(
    request: Operations.ListRecordsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRecordsResponse, Operations.ListRecordsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/records",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
          { name: "DatasetName", value: request.datasetName, schema: s.string() },
        ],
        query: [
          { name: "lastSyncCount", value: request.lastSyncCount, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "syncSessionToken", value: request.syncSessionToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRecordsResponseSchema },
        errorFactory: Operations.ListRecordsError,
      },
      options,
    );
  }

  /**
   * List User Sessions
   *
   * @remarks
   * Lists the active sessions for the currently signed-in user. Amazon Cognito authorizes this
   * operation with the user's access token and returns all of the user's active sessions across
   * every app client in the user pool, including both token sessions and SSO sessions. The
   * IsCurrentSession field identifies the session that the calling access token belongs to. The
   * results are eventually consistent, and new sessions are typically included within a few
   * seconds.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListUserSessionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserSessions(
    request: Operations.ListUserSessionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListUserSessionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListUserSessions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUserSessionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListUserSessionsError,
      },
      options,
    );
  }

  /**
   * List Web Authn Credentials
   *
   * @remarks
   * Generates a list of the currently signed-in user's registered passkey, or WebAuthn,
   * credentials. Authorize this action with a signed-in user's access token. It must include the
   * scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you can't use
   * IAM credentials to authorize requests, and you can't grant IAM permissions in policies. For
   * more information about authorization models in Amazon Cognito, see Using the Amazon Cognito
   * user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListWebAuthnCredentialsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWebAuthnCredentials(
    request: Operations.ListWebAuthnCredentialsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListWebAuthnCredentialsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListWebAuthnCredentials"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListWebAuthnCredentialsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListWebAuthnCredentialsError,
      },
      options,
    );
  }

  /**
   * Lookup Developer Identity
   *
   * @remarks
   * Retrieves the IdentityID associated with a DeveloperUserIdentifier or the list of
   * DeveloperUserIdentifier values associated with an IdentityId for an existing identity. Either
   * IdentityID or DeveloperUserIdentifier must not be null. If you supply only one of these values,
   * the other value will be searched in the database and returned as a part of the response. If you
   * supply both, DeveloperUserIdentifier will be matched against IdentityID. If the values are
   * verified against the database, the response returns both values and is the same as the request.
   * Otherwise, a ResourceConflictException is thrown. LookupDeveloperIdentity is intended for
   * low-throughput control plane operations: for example, to enable customer service to locate an
   * identity ID by username. If you are using it for higher-volume operations such as user
   * authentication, your requests are likely to be throttled. GetOpenIdTokenForDeveloperIdentity is
   * a better option for higher-volume operations for user authentication. You must use Amazon Web
   * Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.LookupDeveloperIdentity2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  lookupDeveloperIdentity2(
    request: Operations.LookupDeveloperIdentity2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.LookupDeveloperIdentity2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#LookupDeveloperIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetLookupDeveloperIdentitySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.LookupDeveloperIdentity2Error,
      },
      options,
    );
  }

  /**
   * Merge Developer Identities
   *
   * @remarks
   * Merges two users having different IdentityIds, existing in the same identity pool, and
   * identified by the same developer provider. You can use this action to request that discrete
   * users be merged and identified as a single user in the Cognito environment. Cognito associates
   * the given source user (SourceUserIdentifier) with the IdentityId of the
   * DestinationUserIdentifier. Only developer-authenticated users can be merged. If the users to be
   * merged are associated with the same public provider, but as two different users, an exception
   * will be thrown. The number of linked logins is limited to 20. So, the number of linked logins
   * for the source user, SourceUserIdentifier, and the destination user, DestinationUserIdentifier,
   * together should not be larger than 20. Otherwise, an exception will be thrown. You must use
   * Amazon Web Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.MergeDeveloperIdentities2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  mergeDeveloperIdentities2(
    request: Operations.MergeDeveloperIdentities2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.MergeDeveloperIdentities2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MergeDeveloperIdentities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetMergeDeveloperIdentitiesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.MergeDeveloperIdentities2Error,
      },
      options,
    );
  }

  /**
   * Register Device
   *
   * @remarks
   * Registers a device to receive push sync notifications.This API can only be called with
   * temporary credentials provided by Cognito Identity. You cannot call this API with developer
   * credentials. RegisterDevice The following examples have been edited for readability. POST /
   * HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID: 368f9200-3eca-449e-93b3-7b9c08d8e185
   * X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.RegisterDevice HOST:
   * cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T194643Z X-AMZ-SECURITY-TOKEN:
   * AUTHORIZATION: AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#RegisterDevice", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "ID_POOL_ID", "IdentityId": "IDENTITY_ID", "Platform": "GCM", "Token": "PUSH_TOKEN" } } 1.1 200
   * OK x-amzn-requestid: 368f9200-3eca-449e-93b3-7b9c08d8e185 date: Sat, 04 Oct 2014 19:46:44 GMT
   * content-type: application/json content-length: 145 { "Output": { "__type":
   * "com.amazonaws.cognito.sync.model#RegisterDeviceResponse", "DeviceId":
   * "5cd28fbe-dd83-47ab-9f83-190
   *
   * @returns Success
   *
   * @throws {@link Operations.RegisterDeviceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerDevice(
    request: Operations.RegisterDeviceRequest,
    options?: RequestOptions,
  ): ApiPromise<RegisterDeviceResponse, Operations.RegisterDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identity/{IdentityId}/device",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitypoolsIdentityDeviceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: registerDeviceResponseSchema },
        errorFactory: Operations.RegisterDeviceError,
      },
      options,
    );
  }

  /**
   * Resend Confirmation Code
   *
   * @remarks
   * Resends the code that confirms a new account for a user who has signed up in your user pool.
   * Amazon Cognito sends confirmation codes to the user attribute in the AutoVerifiedAttributes
   * property of your user pool. When you prompt new users for the confirmation code, include a
   * "Resend code" option that generates a call to this API operation. Amazon Cognito doesn't
   * evaluate Identity and Access Management (IAM) policies in requests for this API operation. For
   * this operation, you can't use IAM credentials to authorize requests, and you can't grant IAM
   * permissions in policies. For more information about authorization models in Amazon Cognito, see
   * Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an
   * SMS text message. Starting June 1, 2021, US telecom carriers require you to register an
   * origination phone number before you can send SMS messages to US phone numbers. If you use SMS
   * text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon
   * Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must
   * receive SMS messages might not be able to sign up, activate their accounts, or sign in.
   *
   * @returns Success
   *
   * @throws {@link Operations.ResendConfirmationCode2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resendConfirmationCode2(
    request: Operations.ResendConfirmationCode2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ResendConfirmationCode2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ResendConfirmationCode"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetResendConfirmationCodeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ResendConfirmationCode2Error,
      },
      options,
    );
  }

  /**
   * Respond To Auth Challenge
   *
   * @remarks
   * Some API operations in a user pool generate a challenge, like a prompt for an MFA code, for
   * device authentication that bypasses MFA, or for a custom authentication challenge. A
   * RespondToAuthChallenge API request provides the answer to that challenge, like a code or a
   * secure remote password (SRP). The parameters of a response to an authentication challenge vary
   * with the type of challenge. For more information about custom authentication challenges, see
   * Custom authentication challenge Lambda triggers. Amazon Cognito doesn't evaluate Identity and
   * Access Management (IAM) policies in requests for this API operation. For this operation, you
   * can't use IAM credentials to authorize requests, and you can't grant IAM permissions in
   * policies. For more information about authorization models in Amazon Cognito, see Using the
   * Amazon Cognito user pools API and user pool endpoints. This action might generate an SMS text
   * message. Starting June 1, 2021, US telecom carriers require you to register an origination
   * phone number before you can send SMS messages to US phone numbers. If you use SMS text messages
   * in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon Cognito uses
   * the
   *
   * @returns Success
   *
   * @throws {@link Operations.RespondToAuthChallenge2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  respondToAuthChallenge2(
    request: Operations.RespondToAuthChallenge2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RespondToAuthChallenge2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#RespondToAuthChallenge"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRespondToAuthChallengeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RespondToAuthChallenge2Error,
      },
      options,
    );
  }

  /**
   * Revoke User Session
   *
   * @remarks
   * Revokes a specific session for the currently signed-in user. Amazon Cognito authorizes this
   * operation with the user's access token, revokes all refresh and access tokens that are
   * associated with the session, and deletes the session record. You can't revoke the session that
   * the calling access token belongs to.
   *
   * @returns Success
   *
   * @throws {@link Operations.RevokeUserSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeUserSession(
    request: Operations.RevokeUserSessionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RevokeUserSessionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#RevokeUserSession"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRevokeUserSessionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RevokeUserSessionError,
      },
      options,
    );
  }

  /**
   * Set Cognito Events
   *
   * @remarks
   * Sets the AWS Lambda function for a given event type for an identity pool. This request only
   * updates the key/value pair specified. Other key/values pairs are not updated. To remove a key
   * value pair, pass a empty value for the particular key.This API can only be called with
   * developer credentials. You cannot call this API with the temporary user credentials provided by
   * Cognito Identity.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetCognitoEventsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setCognitoEvents(
    request: Operations.SetCognitoEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.SetCognitoEventsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/events",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitypoolsEventsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.SetCognitoEventsError,
      },
      options,
    );
  }

  /**
   * Set Identity Pool Configuration
   *
   * @remarks
   * Sets the necessary configuration for push sync.This API can only be called with developer
   * credentials. You cannot call this API with the temporary user credentials provided by Cognito
   * Identity. SetIdentityPoolConfiguration The following examples have been edited for readability.
   * POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID:
   * a46db021-f5dd-45d6-af5b-7069fa4a211b X-AMZ-TARGET:
   * com.amazonaws.cognito.sync.model.AWSCognitoSyncService.SetIdentityPoolConfiguration HOST:
   * cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T200006Z AUTHORIZATION:
   * AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#SetIdentityPoolConfiguration", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "ID_POOL_ID", "PushSync": { "ApplicationArns": ["PLATFORMARN1", "PLATFORMARN2"], "RoleArn":
   * "ROLEARN" } } } 1.1 200 OK x-amzn-requestid: a46db021-f5dd-45d6-af5b-7069fa4a211b date: Sat, 04
   * Oct 2014 20:00:06 GMT content-type: application/json content-length: 332 { "Output": {
   * "__type": "com.amazonaws.cognito.sync.model#SetIdentityPoolConfigur
   *
   * @returns Success
   *
   * @throws {@link Operations.SetIdentityPoolConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setIdentityPoolConfiguration(
    request: Operations.SetIdentityPoolConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<SetIdentityPoolConfigurationResponse, Operations.SetIdentityPoolConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/configuration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => identitypoolsConfigurationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: setIdentityPoolConfigurationResponseSchema },
        errorFactory: Operations.SetIdentityPoolConfigurationError,
      },
      options,
    );
  }

  /**
   * Set User Pool Client Session Configuration
   *
   * @remarks
   * Sets the session configuration for a user pool app client. The configurable client-level
   * setting is the maximum validity period for silent reuse of an SSO session. This operation
   * performs a full replacement of the client-level session configuration; every request parameter
   * is required, and session tracking must be enabled for the user pool. The user pool must be in
   * the Essentials or Plus tier. Otherwise, this operation returns a
   * FeatureUnavailableInTierException.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetUserPoolClientSessionConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setUserPoolClientSessionConfiguration(
    request: Operations.SetUserPoolClientSessionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetUserPoolClientSessionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SetUserPoolClientSessionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSetUserPoolClientSessionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetUserPoolClientSessionConfigurationError,
      },
      options,
    );
  }

  /**
   * Set User Pool Session Configuration
   *
   * @remarks
   * Enables or disables session tracking for a user pool, and sets the pool-wide maximum number of
   * active token sessions that each user can have. This operation performs a full replacement of
   * the pool-level session configuration; every request parameter is required. The user pool must
   * be in the Essentials or Plus tier. Otherwise, this operation returns a
   * FeatureUnavailableInTierException.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetUserPoolSessionConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setUserPoolSessionConfiguration(
    request: Operations.SetUserPoolSessionConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetUserPoolSessionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SetUserPoolSessionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSetUserPoolSessionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetUserPoolSessionConfigurationError,
      },
      options,
    );
  }

  /**
   * Sign Up
   *
   * @remarks
   * Registers a user with an app client and requests a user name, password, and user attributes in
   * the user pool. Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in
   * requests for this API operation. For this operation, you can't use IAM credentials to authorize
   * requests, and you can't grant IAM permissions in policies. For more information about
   * authorization models in Amazon Cognito, see Using the Amazon Cognito user pools API and user
   * pool endpoints. This action might generate an SMS text message. Starting June 1, 2021, US
   * telecom carriers require you to register an origination phone number before you can send SMS
   * messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register
   * a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically.
   * Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up,
   * activate their accounts, or sign in. If you have never used SMS text messages with Amazon
   * Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might
   * place your account in the SMS sandbox. In sandbox mode , you can send messages only to v
   *
   * @returns Success
   *
   * @throws {@link Operations.SignUp2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  signUp2(
    request: Operations.SignUp2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SignUp2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SignUp"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSignUpSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SignUp2Error,
      },
      options,
    );
  }

  /**
   * Start Web Authn Registration
   *
   * @remarks
   * Requests credential creation options from your user pool for the currently signed-in user.
   * Returns information about the user pool, the user profile, and authentication requirements.
   * Users must provide this information in their request to enroll your application with their
   * passkey provider. Authorize this action with a signed-in user's access token. It must include
   * the scope aws.cognito.signin.user.admin.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartWebAuthnRegistrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startWebAuthnRegistration(
    request: Operations.StartWebAuthnRegistrationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartWebAuthnRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#StartWebAuthnRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartWebAuthnRegistrationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartWebAuthnRegistrationError,
      },
      options,
    );
  }

  /**
   * Subscribe To Dataset
   *
   * @remarks
   * Subscribes to receive notifications when a dataset is modified by another device.This API can
   * only be called with temporary credentials provided by Cognito Identity. You cannot call this
   * API with developer credentials. SubscribeToDataset The following examples have been edited for
   * readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZN-REQUESTID:
   * 8b9932b7-201d-4418-a960-0a470e11de9f X-AMZ-TARGET:
   * com.amazonaws.cognito.sync.model.AWSCognitoSyncService.SubscribeToDataset HOST:
   * cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T195350Z X-AMZ-SECURITY-TOKEN:
   * AUTHORIZATION: AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#SubscribeToDataset", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "ID_POOL_ID", "IdentityId": "IDENTITY_ID", "DatasetName": "Rufus", "DeviceId":
   * "5cd28fbe-dd83-47ab-9f83-19093a5fb014" } } 1.1 200 OK x-amzn-requestid:
   * 8b9932b7-201d-4418-a960-0a470e11de9f date: Sat, 04 Oct 2014 19:53:50 GMT content-type:
   * application/json content-length: 99 { "Output": { "__type": "com.amazonaws.cognito.sync
   *
   * @returns Success
   *
   * @throws {@link Operations.SubscribeToDatasetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  subscribeToDataset(
    request: Operations.SubscribeToDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.SubscribeToDatasetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
          { name: "DatasetName", value: request.datasetName, schema: s.string() },
          { name: "DeviceId", value: request.deviceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.SubscribeToDatasetError,
      },
      options,
    );
  }

  /**
   * Unlink Developer Identity
   *
   * @remarks
   * Unlinks a DeveloperUserIdentifier from an existing identity. Unlinked developer users will be
   * considered new identities next time they are seen. If, for a given Cognito identity, you remove
   * all federated identities as well as the developer user identifier, the Cognito identity becomes
   * inaccessible. You must use Amazon Web Services developer credentials to call this operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.UnlinkDeveloperIdentity2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unlinkDeveloperIdentity2(
    request: Operations.UnlinkDeveloperIdentity2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UnlinkDeveloperIdentity2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UnlinkDeveloperIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUnlinkDeveloperIdentitySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UnlinkDeveloperIdentity2Error,
      },
      options,
    );
  }

  /**
   * Unlink Identity
   *
   * @remarks
   * Unlinks a federated identity from an existing account. Unlinked logins will be considered new
   * identities next time they are seen. Removing the last linked login will make this identity
   * inaccessible. This is a public API. You do not need any credentials to call this API.
   *
   * @returns Success
   *
   * @throws {@link Operations.UnlinkIdentity2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unlinkIdentity2(
    request: Operations.UnlinkIdentity2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UnlinkIdentity2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UnlinkIdentity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUnlinkIdentitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UnlinkIdentity2Error,
      },
      options,
    );
  }

  /**
   * Unsubscribe From Dataset
   *
   * @remarks
   * Unsubscribes from receiving notifications when a dataset is modified by another device.This API
   * can only be called with temporary credentials provided by Cognito Identity. You cannot call
   * this API with developer credentials. UnsubscribeFromDataset The following examples have been
   * edited for readability. POST / HTTP/1.1 CONTENT-TYPE: application/json X-AMZ-REQUESTSUPERTRACE:
   * true X-AMZN-REQUESTID: 676896d6-14ca-45b1-8029-6d36b10a077e X-AMZ-TARGET:
   * com.amazonaws.cognito.sync.model.AWSCognitoSyncService.UnsubscribeFromDataset HOST:
   * cognito-sync.us-east-1.amazonaws.com X-AMZ-DATE: 20141004T195446Z X-AMZ-SECURITY-TOKEN:
   * AUTHORIZATION: AWS4-HMAC-SHA256 Credential=,
   * SignedHeaders=content-type;content-length;host;x-amz-date;x-amz-target, Signature= {
   * "Operation": "com.amazonaws.cognito.sync.model#UnsubscribeFromDataset", "Service":
   * "com.amazonaws.cognito.sync.model#AWSCognitoSyncService", "Input": { "IdentityPoolId":
   * "ID_POOL_ID", "IdentityId": "IDENTITY_ID", "DatasetName": "Rufus", "DeviceId":
   * "5cd28fbe-dd83-47ab-9f83-19093a5fb014" } } 1.1 200 OK x-amzn-requestid:
   * 676896d6-14ca-45b1-8029-6d36b10a077e date: Sat, 04 Oct 2014 19:54:46 GMT content-type:
   * application/json content-length: 103 {
   *
   * @returns Success
   *
   * @throws {@link Operations.UnsubscribeFromDatasetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unsubscribeFromDataset(
    request: Operations.UnsubscribeFromDatasetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UnsubscribeFromDatasetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonCognitoIdentityProviderDatasetsApi(
          "/identitypools/{IdentityPoolId}/identities/{IdentityId}/datasets/{DatasetName}/subscriptions/{DeviceId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "IdentityPoolId", value: request.identityPoolId, schema: s.string() },
          { name: "IdentityId", value: request.identityId, schema: s.string() },
          { name: "DatasetName", value: request.datasetName, schema: s.string() },
          { name: "DeviceId", value: request.deviceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UnsubscribeFromDatasetError,
      },
      options,
    );
  }

  /**
   * Update Provisioned Limit
   *
   * @remarks
   * Sets the provisioned limit for a specific API category. The value must be between the default
   * limit and your account-level maximum limit in Service Quotas. Managed login user pools don't
   * support adjustments to the UserAuthentication or UserFederation categories. To increase these
   * limits, submit a Service Quotas increase request. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateProvisionedLimitError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateProvisionedLimit(
    request: Operations.UpdateProvisionedLimitRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateProvisionedLimitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateProvisionedLimit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateProvisionedLimitSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateProvisionedLimitError,
      },
      options,
    );
  }

  /**
   * Verify Software Token
   *
   * @remarks
   * Registers the current user's time-based one-time password (TOTP) authenticator with a code
   * generated in their authenticator app from a private key that's supplied by your user pool.
   * Marks the user's software token MFA status as "verified" if successful. The request takes an
   * access token or a session string, but not both. Amazon Cognito doesn't evaluate Identity and
   * Access Management (IAM) policies in requests for this API operation. For this operation, you
   * can't use IAM credentials to authorize requests, and you can't grant IAM permissions in
   * policies. For more information about authorization models in Amazon Cognito, see Using the
   * Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.VerifySoftwareToken2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifySoftwareToken2(
    request: Operations.VerifySoftwareToken2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.VerifySoftwareToken2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#VerifySoftwareToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetVerifySoftwareTokenSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.VerifySoftwareToken2Error,
      },
      options,
    );
  }

  /**
   * Verify User Attribute
   *
   * @remarks
   * Submits a verification code for a signed-in user who has added or changed a value of an
   * auto-verified attribute. When successful, the user's attribute becomes verified and the
   * attribute email_verified or phone_number_verified becomes true. If your user pool requires
   * verification before Amazon Cognito updates the attribute value, this operation updates the
   * affected attribute to its pending value. Authorize this action with a signed-in user's access
   * token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you can't use IAM credentials to authorize requests, and you can't grant IAM
   * permissions in policies. For more information about authorization models in Amazon Cognito, see
   * Using the Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.VerifyUserAttribute2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyUserAttribute2(
    request: Operations.VerifyUserAttribute2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.VerifyUserAttribute2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#VerifyUserAttribute"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetVerifyUserAttributeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.VerifyUserAttribute2Error,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AdminAddUserToGroup2Request = {
    xAmzTarget: XAmzTargetAdminAddUserToGroup;
  };

  export class AdminAddUserToGroup2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminAddUserToGroup2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminConfirmSignUp2Request = {
    xAmzTarget: XAmzTargetAdminConfirmSignUp;
  };

  export class AdminConfirmSignUp2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminConfirmSignUp2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminCreateUser2Request = {
    xAmzTarget: XAmzTargetAdminCreateUser;
  };

  export class AdminCreateUser2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminCreateUser2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDeleteSoftwareTokenRequestParams = {
    xAmzTarget: XAmzTargetAdminDeleteSoftwareToken;
  };

  export class AdminDeleteSoftwareTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDeleteSoftwareTokenError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDeleteUser2Request = {
    xAmzTarget: XAmzTargetAdminDeleteUser;
  };

  export class AdminDeleteUser2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDeleteUser2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDeleteUserAttributes2Request = {
    xAmzTarget: XAmzTargetAdminDeleteUserAttributes;
  };

  export class AdminDeleteUserAttributes2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDeleteUserAttributes2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDisableProviderForUser2Request = {
    xAmzTarget: XAmzTargetAdminDisableProviderForUser;
  };

  export class AdminDisableProviderForUser2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDisableProviderForUser2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDisableUser2Request = {
    xAmzTarget: XAmzTargetAdminDisableUser;
  };

  export class AdminDisableUser2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDisableUser2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminEnableUser2Request = {
    xAmzTarget: XAmzTargetAdminEnableUser;
  };

  export class AdminEnableUser2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminEnableUser2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminForgetDevice2Request = {
    xAmzTarget: XAmzTargetAdminForgetDevice;
  };

  export class AdminForgetDevice2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminForgetDevice2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminGetDevice2Request = {
    xAmzTarget: XAmzTargetAdminGetDevice;
  };

  export class AdminGetDevice2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminGetDevice2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminGetUser2Request = {
    xAmzTarget: XAmzTargetAdminGetUser;
  };

  export class AdminGetUser2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminGetUser2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminGetUserAuthFactorsRequestParams = {
    xAmzTarget: XAmzTargetAdminGetUserAuthFactors;
  };

  export class AdminGetUserAuthFactorsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminGetUserAuthFactorsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminInitiateAuth2Request = {
    xAmzTarget: XAmzTargetAdminInitiateAuth;
  };

  export class AdminInitiateAuth2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminInitiateAuth2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminLinkProviderForUser2Request = {
    xAmzTarget: XAmzTargetAdminLinkProviderForUser;
  };

  export class AdminLinkProviderForUser2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminLinkProviderForUser2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminListDevices2Request = {
    xAmzTarget: XAmzTargetAdminListDevices;
  };

  export class AdminListDevices2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminListDevices2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminListGroupsForUser2Request = {
    xAmzTarget: XAmzTargetAdminListGroupsForUser;
  };

  export class AdminListGroupsForUser2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminListGroupsForUser2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminListUserAuthEvents2Request = {
    xAmzTarget: XAmzTargetAdminListUserAuthEvents;
  };

  export class AdminListUserAuthEvents2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminListUserAuthEvents2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminListUserSessionsRequestParams = {
    xAmzTarget: XAmzTargetAdminListUserSessions;
  };

  export class AdminListUserSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminListUserSessionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminRemoveUserFromGroup2Request = {
    xAmzTarget: XAmzTargetAdminRemoveUserFromGroup;
  };

  export class AdminRemoveUserFromGroup2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminRemoveUserFromGroup2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminResetUserPassword2Request = {
    xAmzTarget: XAmzTargetAdminResetUserPassword;
  };

  export class AdminResetUserPassword2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminResetUserPassword2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminRespondToAuthChallenge2Request = {
    xAmzTarget: XAmzTargetAdminRespondToAuthChallenge;
  };

  export class AdminRespondToAuthChallenge2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminRespondToAuthChallenge2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminRevokeUserSessionRequestParams = {
    xAmzTarget: XAmzTargetAdminRevokeUserSession;
  };

  export class AdminRevokeUserSessionError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminRevokeUserSessionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminSetUserMfaPreference2Request = {
    xAmzTarget: XAmzTargetAdminSetUserMfaPreference;
  };

  export class AdminSetUserMfaPreference2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminSetUserMfaPreference2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type AdminSetUserPassword2Request = {
    xAmzTarget: XAmzTargetAdminSetUserPassword;
  };

  export class AdminSetUserPassword2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminSetUserPassword2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminSetUserSettings2Request = {
    xAmzTarget: XAmzTargetAdminSetUserSettings;
  };

  export class AdminSetUserSettings2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminSetUserSettings2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type AdminUpdateAuthEventFeedback2Request = {
    xAmzTarget: XAmzTargetAdminUpdateAuthEventFeedback;
  };

  export class AdminUpdateAuthEventFeedback2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminUpdateAuthEventFeedback2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminUpdateDeviceStatus2Request = {
    xAmzTarget: XAmzTargetAdminUpdateDeviceStatus;
  };

  export class AdminUpdateDeviceStatus2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminUpdateDeviceStatus2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminUpdateUserAttributes2Request = {
    xAmzTarget: XAmzTargetAdminUpdateUserAttributes;
  };

  export class AdminUpdateUserAttributes2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminUpdateUserAttributes2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminUserGlobalSignOut2Request = {
    xAmzTarget: XAmzTargetAdminUserGlobalSignOut;
  };

  export class AdminUserGlobalSignOut2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminUserGlobalSignOut2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BulkPublishRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
  };

  export class BulkPublishError extends ApiError {
    declare readonly payload:
      | Declared<"alreadyStreamedException", AlreadyStreamedException>
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BulkPublishError> = [
      {
        on: 400,
        kind: "alreadyStreamedException",
        decode: { kind: "json", schema: alreadyStreamedExceptionSchema },
      },
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type ChangePassword2Request = {
    xAmzTarget: XAmzTargetChangePassword;
  };

  export class ChangePassword2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ChangePassword2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CompleteWebAuthnRegistrationRequestParams = {
    xAmzTarget: XAmzTargetCompleteWebAuthnRegistration;
  };

  export class CompleteWebAuthnRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompleteWebAuthnRegistrationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmDevice2Request = {
    xAmzTarget: XAmzTargetConfirmDevice;
  };

  export class ConfirmDevice2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmDevice2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmForgotPassword2Request = {
    xAmzTarget: XAmzTargetConfirmForgotPassword;
  };

  export class ConfirmForgotPassword2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmForgotPassword2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmSignUp2Request = {
    xAmzTarget: XAmzTargetConfirmSignUp;
  };

  export class ConfirmSignUp2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmSignUp2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteWebAuthnCredentialRequestParams = {
    xAmzTarget: XAmzTargetDeleteWebAuthnCredential;
  };

  export class DeleteWebAuthnCredentialError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWebAuthnCredentialError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeIdentityPoolUsageRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
  };

  export class DescribeIdentityPoolUsageError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIdentityPoolUsageError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DescribeIdentityUsageRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityId: string;
  };

  export class DescribeIdentityUsageError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIdentityUsageError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ForgetDevice2Request = {
    xAmzTarget: XAmzTargetForgetDevice;
  };

  export class ForgetDevice2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ForgetDevice2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ForgotPassword2Request = {
    xAmzTarget: XAmzTargetForgotPassword;
  };

  export class ForgotPassword2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ForgotPassword2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetBulkPublishDetailsRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
  };

  export class GetBulkPublishDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBulkPublishDetailsError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type GetClientTokenRequestParams = {
    xAmzTarget: XAmzTargetGetClientToken;
  };

  export class GetClientTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClientTokenError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetCognitoEventsRequest = {
    /** The Cognito Identity Pool ID for the request */
    identityPoolId: string;
  };

  export class GetCognitoEventsError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCognitoEventsError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type GetIdentityPoolConfigurationRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. This is the ID of the pool for which to return a configuration.
     */
    identityPoolId: string;
  };

  export class GetIdentityPoolConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdentityPoolConfigurationError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type GetProvisionedLimitRequestParams = {
    xAmzTarget: XAmzTargetGetProvisionedLimit;
  };

  export class GetProvisionedLimitError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProvisionedLimitError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetTokensFromRefreshTokenRequestParams = {
    xAmzTarget: XAmzTargetGetTokensFromRefreshToken;
  };

  export class GetTokensFromRefreshTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTokensFromRefreshTokenError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetUserAuthFactorsRequestParams = {
    xAmzTarget: XAmzTargetGetUserAuthFactors;
  };

  export class GetUserAuthFactorsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserAuthFactorsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetUserPoolClientSessionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetGetUserPoolClientSessionConfiguration;
  };

  export class GetUserPoolClientSessionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserPoolClientSessionConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetUserPoolSessionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetGetUserPoolSessionConfiguration;
  };

  export class GetUserPoolSessionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserPoolSessionConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GlobalSignOut2Request = {
    xAmzTarget: XAmzTargetGlobalSignOut;
  };

  export class GlobalSignOut2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GlobalSignOut2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type InitiateAuth2Request = {
    xAmzTarget: XAmzTargetInitiateAuth;
  };

  export class InitiateAuth2Error extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<InitiateAuth2Error> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListIdentityPoolUsageRequest = {
    /** A pagination token for obtaining the next page of results. */
    nextToken?: string;
    /** The maximum number of results to be returned. */
    maxResults?: number;
  };

  export class ListIdentityPoolUsageError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdentityPoolUsageError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ListRecordsRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityPoolId: string;
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. GUID generation is unique within a region.
     */
    identityId: string;
    /**
     * A string of up to 128 characters. Allowed characters are a-z, A-Z, 0-9, '_' (underscore), '-'
     * (dash), and '.' (dot).
     */
    datasetName: string;
    /** The last server sync count for this record. */
    lastSyncCount?: number;
    /** A pagination token for obtaining the next page of results. */
    nextToken?: string;
    /** The maximum number of results to be returned. */
    maxResults?: number;
    /** A token containing a session ID, identity ID, and expiration. */
    syncSessionToken?: string;
  };

  export class ListRecordsError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecordsError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ListUserSessionsRequestParams = {
    xAmzTarget: XAmzTargetListUserSessions;
  };

  export class ListUserSessionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserSessionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListWebAuthnCredentialsRequestParams = {
    xAmzTarget: XAmzTargetListWebAuthnCredentials;
  };

  export class ListWebAuthnCredentialsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWebAuthnCredentialsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type LookupDeveloperIdentity2Request = {
    xAmzTarget: XAmzTargetLookupDeveloperIdentity;
  };

  export class LookupDeveloperIdentity2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<LookupDeveloperIdentity2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type MergeDeveloperIdentities2Request = {
    xAmzTarget: XAmzTargetMergeDeveloperIdentities;
  };

  export class MergeDeveloperIdentities2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MergeDeveloperIdentities2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type RegisterDeviceRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. Here, the ID of the pool that the identity belongs to.
     */
    identityPoolId: string;
    /** The unique ID for this identity. */
    identityId: string;
    body?: IdentitypoolsIdentityDeviceRequest;
  };

  export class RegisterDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"invalidConfigurationException", InvalidConfigurationException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterDeviceError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidConfigurationException",
        decode: { kind: "json", schema: invalidConfigurationExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ResendConfirmationCode2Request = {
    xAmzTarget: XAmzTargetResendConfirmationCode;
  };

  export class ResendConfirmationCode2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResendConfirmationCode2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type RespondToAuthChallenge2Request = {
    xAmzTarget: XAmzTargetRespondToAuthChallenge;
  };

  export class RespondToAuthChallenge2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RespondToAuthChallenge2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type RevokeUserSessionRequestParams = {
    xAmzTarget: XAmzTargetRevokeUserSession;
  };

  export class RevokeUserSessionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeUserSessionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SetCognitoEventsRequest = {
    /** The Cognito Identity Pool to use when configuring Cognito Events */
    identityPoolId: string;
    body?: IdentitypoolsEventsRequest;
  };

  export class SetCognitoEventsError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncInvalidParameterException", CognitoSyncInvalidParameterException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetCognitoEventsError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "cognitoSyncInvalidParameterException",
        decode: { kind: "json", schema: cognitoSyncInvalidParameterExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type SetIdentityPoolConfigurationRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. This is the ID of the pool to modify.
     */
    identityPoolId: string;
    body?: IdentitypoolsConfigurationRequest;
  };

  export class SetIdentityPoolConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncConcurrentModificationException", CognitoSyncConcurrentModificationException>
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetIdentityPoolConfigurationError> = [
      {
        on: 400,
        kind: "cognitoSyncConcurrentModificationException",
        decode: { kind: "json", schema: cognitoSyncConcurrentModificationExceptionSchema },
      },
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type SetUserPoolClientSessionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetSetUserPoolClientSessionConfiguration;
  };

  export class SetUserPoolClientSessionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetUserPoolClientSessionConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SetUserPoolSessionConfigurationRequestParams = {
    xAmzTarget: XAmzTargetSetUserPoolSessionConfiguration;
  };

  export class SetUserPoolSessionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetUserPoolSessionConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SignUp2Request = {
    xAmzTarget: XAmzTargetSignUp;
  };

  export class SignUp2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SignUp2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartWebAuthnRegistrationRequestParams = {
    xAmzTarget: XAmzTargetStartWebAuthnRegistration;
  };

  export class StartWebAuthnRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartWebAuthnRegistrationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SubscribeToDatasetRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. The ID of the pool to which the identity belongs.
     */
    identityPoolId: string;
    /** Unique ID for this identity. */
    identityId: string;
    /** The name of the dataset to subcribe to. */
    datasetName: string;
    /** The unique ID generated for this device by Cognito. */
    deviceId: string;
  };

  export class SubscribeToDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"invalidConfigurationException", InvalidConfigurationException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubscribeToDatasetError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidConfigurationException",
        decode: { kind: "json", schema: invalidConfigurationExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UnlinkDeveloperIdentity2Request = {
    xAmzTarget: XAmzTargetUnlinkDeveloperIdentity;
  };

  export class UnlinkDeveloperIdentity2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnlinkDeveloperIdentity2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UnlinkIdentity2Request = {
    xAmzTarget: XAmzTargetUnlinkIdentity;
  };

  export class UnlinkIdentity2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnlinkIdentity2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UnsubscribeFromDatasetRequest = {
    /**
     * A name-spaced GUID (for example, us-east-1:23EC4050-6AEA-7089-A2DD-08002EXAMPLE) created by
     * Amazon Cognito. The ID of the pool to which this identity belongs.
     */
    identityPoolId: string;
    /** Unique ID for this identity. */
    identityId: string;
    /** The name of the dataset from which to unsubcribe. */
    datasetName: string;
    /** The unique ID generated for this device by Cognito. */
    deviceId: string;
  };

  export class UnsubscribeFromDatasetError extends ApiError {
    declare readonly payload:
      | Declared<"cognitoSyncInternalErrorException", CognitoSyncInternalErrorException>
      | Declared<"invalidConfigurationException", InvalidConfigurationException>
      | Declared<"cognitoSyncNotAuthorizedException", CognitoSyncNotAuthorizedException>
      | Declared<"cognitoSyncResourceNotFoundException", CognitoSyncResourceNotFoundException>
      | Declared<"cognitoSyncTooManyRequestsException", CognitoSyncTooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnsubscribeFromDatasetError> = [
      {
        on: 500,
        kind: "cognitoSyncInternalErrorException",
        decode: { kind: "json", schema: cognitoSyncInternalErrorExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidConfigurationException",
        decode: { kind: "json", schema: invalidConfigurationExceptionSchema },
      },
      {
        on: 403,
        kind: "cognitoSyncNotAuthorizedException",
        decode: { kind: "json", schema: cognitoSyncNotAuthorizedExceptionSchema },
      },
      {
        on: 404,
        kind: "cognitoSyncResourceNotFoundException",
        decode: { kind: "json", schema: cognitoSyncResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "cognitoSyncTooManyRequestsException",
        decode: { kind: "json", schema: cognitoSyncTooManyRequestsExceptionSchema },
      },
    ];
  }

  export type UpdateProvisionedLimitRequestParams = {
    xAmzTarget: XAmzTargetUpdateProvisionedLimit;
  };

  export class UpdateProvisionedLimitError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProvisionedLimitError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type VerifySoftwareToken2Request = {
    xAmzTarget: XAmzTargetVerifySoftwareToken;
  };

  export class VerifySoftwareToken2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifySoftwareToken2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type VerifyUserAttribute2Request = {
    xAmzTarget: XAmzTargetVerifyUserAttribute;
  };

  export class VerifyUserAttribute2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifyUserAttribute2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
