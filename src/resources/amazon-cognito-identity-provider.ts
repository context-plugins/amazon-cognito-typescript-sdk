import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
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
  xAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApiSchema,
  type XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi,
} from "../models/xamz-target-amazon-cognito-identity-provider-amazon-cognito-identity-provider-api.js";
import {
  xAmzTargetAssociateSoftwareTokenSchema,
  type XAmzTargetAssociateSoftwareToken,
} from "../models/xamz-target-associate-software-token.js";
import {
  xAmzTargetChangePasswordSchema,
  type XAmzTargetChangePassword,
} from "../models/xamz-target-change-password.js";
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
  xAmzTargetCreateGroupSchema,
  type XAmzTargetCreateGroup,
} from "../models/xamz-target-create-group.js";
import {
  xAmzTargetCreateIdentityProviderSchema,
  type XAmzTargetCreateIdentityProvider,
} from "../models/xamz-target-create-identity-provider.js";
import {
  xAmzTargetCreateResourceServerSchema,
  type XAmzTargetCreateResourceServer,
} from "../models/xamz-target-create-resource-server.js";
import {
  xAmzTargetCreateUserImportJobSchema,
  type XAmzTargetCreateUserImportJob,
} from "../models/xamz-target-create-user-import-job.js";
import {
  xAmzTargetCreateUserPoolClientSchema,
  type XAmzTargetCreateUserPoolClient,
} from "../models/xamz-target-create-user-pool-client.js";
import {
  xAmzTargetCreateUserPoolDomainSchema,
  type XAmzTargetCreateUserPoolDomain,
} from "../models/xamz-target-create-user-pool-domain.js";
import {
  xAmzTargetCreateUserPoolSchema,
  type XAmzTargetCreateUserPool,
} from "../models/xamz-target-create-user-pool.js";
import {
  xAmzTargetDeleteGroupSchema,
  type XAmzTargetDeleteGroup,
} from "../models/xamz-target-delete-group.js";
import {
  xAmzTargetDeleteIdentityProviderSchema,
  type XAmzTargetDeleteIdentityProvider,
} from "../models/xamz-target-delete-identity-provider.js";
import {
  xAmzTargetDeleteResourceServerSchema,
  type XAmzTargetDeleteResourceServer,
} from "../models/xamz-target-delete-resource-server.js";
import {
  xAmzTargetDeleteUserAttributesSchema,
  type XAmzTargetDeleteUserAttributes,
} from "../models/xamz-target-delete-user-attributes.js";
import {
  xAmzTargetDeleteUserPoolClientSchema,
  type XAmzTargetDeleteUserPoolClient,
} from "../models/xamz-target-delete-user-pool-client.js";
import {
  xAmzTargetDeleteUserPoolDomainSchema,
  type XAmzTargetDeleteUserPoolDomain,
} from "../models/xamz-target-delete-user-pool-domain.js";
import {
  xAmzTargetDeleteUserPoolSchema,
  type XAmzTargetDeleteUserPool,
} from "../models/xamz-target-delete-user-pool.js";
import { xAmzTargetDeleteUserSchema, type XAmzTargetDeleteUser } from "../models/xamz-target-delete-user.js";
import {
  xAmzTargetDescribeIdentityProviderSchema,
  type XAmzTargetDescribeIdentityProvider,
} from "../models/xamz-target-describe-identity-provider.js";
import {
  xAmzTargetDescribeResourceServerSchema,
  type XAmzTargetDescribeResourceServer,
} from "../models/xamz-target-describe-resource-server.js";
import {
  xAmzTargetDescribeRiskConfigurationSchema,
  type XAmzTargetDescribeRiskConfiguration,
} from "../models/xamz-target-describe-risk-configuration.js";
import {
  xAmzTargetDescribeUserImportJobSchema,
  type XAmzTargetDescribeUserImportJob,
} from "../models/xamz-target-describe-user-import-job.js";
import {
  xAmzTargetDescribeUserPoolClientSchema,
  type XAmzTargetDescribeUserPoolClient,
} from "../models/xamz-target-describe-user-pool-client.js";
import {
  xAmzTargetDescribeUserPoolDomainSchema,
  type XAmzTargetDescribeUserPoolDomain,
} from "../models/xamz-target-describe-user-pool-domain.js";
import {
  xAmzTargetDescribeUserPoolSchema,
  type XAmzTargetDescribeUserPool,
} from "../models/xamz-target-describe-user-pool.js";
import {
  xAmzTargetForgetDeviceSchema,
  type XAmzTargetForgetDevice,
} from "../models/xamz-target-forget-device.js";
import {
  xAmzTargetForgotPasswordSchema,
  type XAmzTargetForgotPassword,
} from "../models/xamz-target-forgot-password.js";
import {
  xAmzTargetGetCsvHeaderSchema,
  type XAmzTargetGetCsvHeader,
} from "../models/xamz-target-get-csv-header.js";
import { xAmzTargetGetDeviceSchema, type XAmzTargetGetDevice } from "../models/xamz-target-get-device.js";
import { xAmzTargetGetGroupSchema, type XAmzTargetGetGroup } from "../models/xamz-target-get-group.js";
import {
  xAmzTargetGetIdentityProviderByIdentifierSchema,
  type XAmzTargetGetIdentityProviderByIdentifier,
} from "../models/xamz-target-get-identity-provider-by-identifier.js";
import {
  xAmzTargetGetLogDeliveryConfigurationSchema,
  type XAmzTargetGetLogDeliveryConfiguration,
} from "../models/xamz-target-get-log-delivery-configuration.js";
import {
  xAmzTargetGetSigningCertificateSchema,
  type XAmzTargetGetSigningCertificate,
} from "../models/xamz-target-get-signing-certificate.js";
import {
  xAmzTargetGetUiCustomizationSchema,
  type XAmzTargetGetUiCustomization,
} from "../models/xamz-target-get-ui-customization.js";
import {
  xAmzTargetGetUserAttributeVerificationCodeSchema,
  type XAmzTargetGetUserAttributeVerificationCode,
} from "../models/xamz-target-get-user-attribute-verification-code.js";
import {
  xAmzTargetGetUserPoolMfaConfigSchema,
  type XAmzTargetGetUserPoolMfaConfig,
} from "../models/xamz-target-get-user-pool-mfa-config.js";
import { xAmzTargetGetUserSchema, type XAmzTargetGetUser } from "../models/xamz-target-get-user.js";
import {
  xAmzTargetGlobalSignOutSchema,
  type XAmzTargetGlobalSignOut,
} from "../models/xamz-target-global-sign-out.js";
import {
  xAmzTargetInitiateAuthSchema,
  type XAmzTargetInitiateAuth,
} from "../models/xamz-target-initiate-auth.js";
import {
  xAmzTargetListDevicesSchema,
  type XAmzTargetListDevices,
} from "../models/xamz-target-list-devices.js";
import { xAmzTargetListGroupsSchema, type XAmzTargetListGroups } from "../models/xamz-target-list-groups.js";
import {
  xAmzTargetListIdentityProvidersSchema,
  type XAmzTargetListIdentityProviders,
} from "../models/xamz-target-list-identity-providers.js";
import {
  xAmzTargetListResourceServersSchema,
  type XAmzTargetListResourceServers,
} from "../models/xamz-target-list-resource-servers.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetListUserImportJobsSchema,
  type XAmzTargetListUserImportJobs,
} from "../models/xamz-target-list-user-import-jobs.js";
import {
  xAmzTargetListUserPoolClientsSchema,
  type XAmzTargetListUserPoolClients,
} from "../models/xamz-target-list-user-pool-clients.js";
import {
  xAmzTargetListUserPoolsSchema,
  type XAmzTargetListUserPools,
} from "../models/xamz-target-list-user-pools.js";
import {
  xAmzTargetListUsersInGroupSchema,
  type XAmzTargetListUsersInGroup,
} from "../models/xamz-target-list-users-in-group.js";
import { xAmzTargetListUsersSchema, type XAmzTargetListUsers } from "../models/xamz-target-list-users.js";
import {
  xAmzTargetResendConfirmationCodeSchema,
  type XAmzTargetResendConfirmationCode,
} from "../models/xamz-target-resend-confirmation-code.js";
import {
  xAmzTargetRespondToAuthChallengeSchema,
  type XAmzTargetRespondToAuthChallenge,
} from "../models/xamz-target-respond-to-auth-challenge.js";
import {
  xAmzTargetRevokeTokenSchema,
  type XAmzTargetRevokeToken,
} from "../models/xamz-target-revoke-token.js";
import {
  xAmzTargetSetLogDeliveryConfigurationSchema,
  type XAmzTargetSetLogDeliveryConfiguration,
} from "../models/xamz-target-set-log-delivery-configuration.js";
import {
  xAmzTargetSetRiskConfigurationSchema,
  type XAmzTargetSetRiskConfiguration,
} from "../models/xamz-target-set-risk-configuration.js";
import {
  xAmzTargetSetUiCustomizationSchema,
  type XAmzTargetSetUiCustomization,
} from "../models/xamz-target-set-ui-customization.js";
import {
  xAmzTargetSetUserMfaPreferenceSchema,
  type XAmzTargetSetUserMfaPreference,
} from "../models/xamz-target-set-user-mfa-preference.js";
import {
  xAmzTargetSetUserPoolMfaConfigSchema,
  type XAmzTargetSetUserPoolMfaConfig,
} from "../models/xamz-target-set-user-pool-mfa-config.js";
import {
  xAmzTargetSetUserSettingsSchema,
  type XAmzTargetSetUserSettings,
} from "../models/xamz-target-set-user-settings.js";
import { xAmzTargetSignUpSchema, type XAmzTargetSignUp } from "../models/xamz-target-sign-up.js";
import {
  xAmzTargetStartUserImportJobSchema,
  type XAmzTargetStartUserImportJob,
} from "../models/xamz-target-start-user-import-job.js";
import {
  xAmzTargetStopUserImportJobSchema,
  type XAmzTargetStopUserImportJob,
} from "../models/xamz-target-stop-user-import-job.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateAuthEventFeedbackSchema,
  type XAmzTargetUpdateAuthEventFeedback,
} from "../models/xamz-target-update-auth-event-feedback.js";
import {
  xAmzTargetUpdateDeviceStatusSchema,
  type XAmzTargetUpdateDeviceStatus,
} from "../models/xamz-target-update-device-status.js";
import {
  xAmzTargetUpdateGroupSchema,
  type XAmzTargetUpdateGroup,
} from "../models/xamz-target-update-group.js";
import {
  xAmzTargetUpdateIdentityProviderSchema,
  type XAmzTargetUpdateIdentityProvider,
} from "../models/xamz-target-update-identity-provider.js";
import {
  xAmzTargetUpdateResourceServerSchema,
  type XAmzTargetUpdateResourceServer,
} from "../models/xamz-target-update-resource-server.js";
import {
  xAmzTargetUpdateUserAttributesSchema,
  type XAmzTargetUpdateUserAttributes,
} from "../models/xamz-target-update-user-attributes.js";
import {
  xAmzTargetUpdateUserPoolClientSchema,
  type XAmzTargetUpdateUserPoolClient,
} from "../models/xamz-target-update-user-pool-client.js";
import {
  xAmzTargetUpdateUserPoolDomainSchema,
  type XAmzTargetUpdateUserPoolDomain,
} from "../models/xamz-target-update-user-pool-domain.js";
import {
  xAmzTargetUpdateUserPoolSchema,
  type XAmzTargetUpdateUserPool,
} from "../models/xamz-target-update-user-pool.js";
import {
  xAmzTargetVerifySoftwareTokenSchema,
  type XAmzTargetVerifySoftwareToken,
} from "../models/xamz-target-verify-software-token.js";
import {
  xAmzTargetVerifyUserAttributeSchema,
  type XAmzTargetVerifyUserAttribute,
} from "../models/xamz-target-verify-user-attribute.js";
import type { Servers } from "../servers.js";

export class AmazonCognitoIdentityProvider {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Custom Attributes
   *
   * @remarks
   * Adds additional user attributes to the user pool schema. Custom attributes can be mutable or
   * immutable and have a custom: or dev: prefix. For more information, see Custom attributes.
   * Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.AddCustomAttributesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addCustomAttributes(
    request: AmazonCognitoIdentityProvider.AddCustomAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AddCustomAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AddCustomAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.AddCustomAttributesError,
      },
      options,
    );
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminAddUserToGroupError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminAddUserToGroup(
    request: AmazonCognitoIdentityProvider.AdminAddUserToGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminAddUserToGroupError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminAddUserToGroupError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminConfirmSignUpError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminConfirmSignUp(
    request: AmazonCognitoIdentityProvider.AdminConfirmSignUpRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminConfirmSignUpError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminConfirmSignUpError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminCreateUserError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminCreateUser(
    request: AmazonCognitoIdentityProvider.AdminCreateUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminCreateUserError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminCreateUserError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminDeleteUserError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDeleteUser(
    request: AmazonCognitoIdentityProvider.AdminDeleteUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminDeleteUserError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminDeleteUserError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDeleteUserAttributes(
    request: AmazonCognitoIdentityProvider.AdminDeleteUserAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminDeleteUserAttributesError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminDisableProviderForUserError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDisableProviderForUser(
    request: AmazonCognitoIdentityProvider.AdminDisableProviderForUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminDisableProviderForUserError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminDisableProviderForUserError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminDisableUserError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminDisableUser(
    request: AmazonCognitoIdentityProvider.AdminDisableUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminDisableUserError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminDisableUserError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminEnableUserError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminEnableUser(
    request: AmazonCognitoIdentityProvider.AdminEnableUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminEnableUserError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminEnableUserError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminForgetDeviceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminForgetDevice(
    request: AmazonCognitoIdentityProvider.AdminForgetDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminForgetDeviceError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminForgetDeviceError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminGetDeviceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminGetDevice(
    request: AmazonCognitoIdentityProvider.AdminGetDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminGetDeviceError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminGetDeviceError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminGetUserError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminGetUser(
    request: AmazonCognitoIdentityProvider.AdminGetUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminGetUserError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminGetUserError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminInitiateAuthError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminInitiateAuth(
    request: AmazonCognitoIdentityProvider.AdminInitiateAuthRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminInitiateAuthError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminInitiateAuthError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminLinkProviderForUserError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminLinkProviderForUser(
    request: AmazonCognitoIdentityProvider.AdminLinkProviderForUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminLinkProviderForUserError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminLinkProviderForUserError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminListDevicesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminListDevices(
    request: AmazonCognitoIdentityProvider.AdminListDevicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminListDevicesError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminListDevicesError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminListGroupsForUserError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminListGroupsForUser(
    request: AmazonCognitoIdentityProvider.AdminListGroupsForUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminListGroupsForUserError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminListGroupsForUserError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminListUserAuthEventsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminListUserAuthEvents(
    request: AmazonCognitoIdentityProvider.AdminListUserAuthEventsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminListUserAuthEventsError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminListUserAuthEventsError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminRemoveUserFromGroup(
    request: AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminRemoveUserFromGroupError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminResetUserPasswordError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminResetUserPassword(
    request: AmazonCognitoIdentityProvider.AdminResetUserPasswordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminResetUserPasswordError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminResetUserPasswordError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminRespondToAuthChallenge(
    request: AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminRespondToAuthChallengeError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminSetUserMfaPreference(
    request: AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminSetUserMfaPreferenceError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminSetUserPasswordError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminSetUserPassword(
    request: AmazonCognitoIdentityProvider.AdminSetUserPasswordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminSetUserPasswordError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminSetUserPasswordError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminSetUserSettingsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminSetUserSettings(
    request: AmazonCognitoIdentityProvider.AdminSetUserSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminSetUserSettingsError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminSetUserSettingsError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminUpdateAuthEventFeedback(
    request: AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminUpdateAuthEventFeedbackError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminUpdateDeviceStatus(
    request: AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminUpdateDeviceStatusError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminUpdateUserAttributes(
    request: AmazonCognitoIdentityProvider.AdminUpdateUserAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminUpdateUserAttributesError,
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
   * @throws {@link AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  adminUserGlobalSignOut(
    request: AmazonCognitoIdentityProvider.AdminUserGlobalSignOutRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError> {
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
        errorFactory: AmazonCognitoIdentityProvider.AdminUserGlobalSignOutError,
      },
      options,
    );
  }

  /**
   * Associate Software Token
   *
   * @remarks
   * Begins setup of time-based one-time password (TOTP) multi-factor authentication (MFA) for a
   * user, with a unique private key that Amazon Cognito generates and returns in the API response.
   * You can authorize an AssociateSoftwareToken request with either the user's access token, or a
   * session string from a challenge response that you received from Amazon Cognito. Amazon Cognito
   * doesn't evaluate Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you can't use IAM credentials to authorize requests, and you
   * can't grant IAM permissions in policies. For more information about authorization models in
   * Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints. Authorize
   * this action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.AssociateSoftwareTokenError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateSoftwareToken(
    request: AmazonCognitoIdentityProvider.AssociateSoftwareTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.AssociateSoftwareTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#AssociateSoftwareToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAssociateSoftwareTokenSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.AssociateSoftwareTokenError,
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
   * @throws {@link AmazonCognitoIdentityProvider.ChangePasswordError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  changePassword(
    request: AmazonCognitoIdentityProvider.ChangePasswordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ChangePasswordError> {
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
        errorFactory: AmazonCognitoIdentityProvider.ChangePasswordError,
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
   * @throws {@link AmazonCognitoIdentityProvider.ConfirmDeviceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmDevice(
    request: AmazonCognitoIdentityProvider.ConfirmDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ConfirmDeviceError> {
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
        errorFactory: AmazonCognitoIdentityProvider.ConfirmDeviceError,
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
   * @throws {@link AmazonCognitoIdentityProvider.ConfirmForgotPasswordError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmForgotPassword(
    request: AmazonCognitoIdentityProvider.ConfirmForgotPasswordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ConfirmForgotPasswordError> {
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
        errorFactory: AmazonCognitoIdentityProvider.ConfirmForgotPasswordError,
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
   * @throws {@link AmazonCognitoIdentityProvider.ConfirmSignUpError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  confirmSignUp(
    request: AmazonCognitoIdentityProvider.ConfirmSignUpRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ConfirmSignUpError> {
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
        errorFactory: AmazonCognitoIdentityProvider.ConfirmSignUpError,
      },
      options,
    );
  }

  /**
   * Create Group
   *
   * @remarks
   * Creates a new group in the specified user pool. For more information about user pool groups,
   * see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access Management (IAM)
   * policies in requests for this API operation. For this operation, you must use IAM credentials
   * to authorize requests, and you must grant yourself the corresponding IAM permission in a
   * policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools
   * API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.CreateGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createGroup(
    request: AmazonCognitoIdentityProvider.CreateGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.CreateGroupError,
      },
      options,
    );
  }

  /**
   * Create Identity Provider
   *
   * @remarks
   * Adds a configuration and trust relationship between a third-party identity provider (IdP) and a
   * user pool. Amazon Cognito accepts sign-in with third-party identity providers through managed
   * login and OIDC relying-party libraries. For more information, see Third-party IdP sign-in.
   * Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.CreateIdentityProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIdentityProvider(
    request: AmazonCognitoIdentityProvider.CreateIdentityProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateIdentityProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateIdentityProviderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.CreateIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Create Resource Server
   *
   * @remarks
   * Creates a new OAuth2.0 resource server and defines custom scopes within it. Resource servers
   * are associated with custom scopes and machine-to-machine (M2M) authorization. For more
   * information, see Access control with resource servers. Amazon Cognito evaluates Identity and
   * Access Management (IAM) policies in requests for this API operation. For this operation, you
   * must use IAM credentials to authorize requests, and you must grant yourself the corresponding
   * IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the
   * Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.CreateResourceServerError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createResourceServer(
    request: AmazonCognitoIdentityProvider.CreateResourceServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateResourceServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateResourceServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateResourceServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.CreateResourceServerError,
      },
      options,
    );
  }

  /**
   * Create User Import Job
   *
   * @remarks
   * Creates a user import job. You can import users into user pools from a comma-separated values
   * (CSV) file without adding Amazon Cognito MAU costs to your Amazon Web Services bill. Amazon
   * Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.CreateUserImportJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUserImportJob(
    request: AmazonCognitoIdentityProvider.CreateUserImportJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateUserImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateUserImportJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateUserImportJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.CreateUserImportJobError,
      },
      options,
    );
  }

  /**
   * Create User Pool
   *
   * @remarks
   * Creates a new Amazon Cognito user pool. This operation sets basic and advanced configuration
   * options. If you don't provide a value for an attribute, Amazon Cognito sets it to its default
   * value. This action might generate an SMS text message. Starting June 1, 2021, US telecom
   * carriers require you to register an origination phone number before you can send SMS messages
   * to US phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone
   * number with Amazon Pinpoint. Amazon Cognito uses the registered number automatically.
   * Otherwise, Amazon Cognito users who must receive SMS messages might not be able to sign up,
   * activate their accounts, or sign in. If you have never used SMS text messages with Amazon
   * Cognito or any other Amazon Web Services service, Amazon Simple Notification Service might
   * place your account in the SMS sandbox. In sandbox mode , you can send messages only to verified
   * phone numbers. After you test your app while in the sandbox environment, you can move out of
   * the sandbox and into production. For more information, see SMS message settings for Amazon
   * Cognito user pools in the Amazon Cognito Developer Guide. Amazon Cognito evaluates Identity and
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.CreateUserPoolError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUserPool(
    request: AmazonCognitoIdentityProvider.CreateUserPoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateUserPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateUserPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateUserPoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.CreateUserPoolError,
      },
      options,
    );
  }

  /**
   * Create User Pool Client
   *
   * @remarks
   * Creates an app client in a user pool. This operation sets basic and advanced configuration
   * options. Unlike app clients created in the console, Amazon Cognito doesn't automatically assign
   * a branding style to app clients that you configure with this API operation. Managed login and
   * classic hosted UI pages aren't available for your client until after you apply a branding
   * style. If you don't provide a value for an attribute, Amazon Cognito sets it to its default
   * value. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for
   * this API operation. For this operation, you must use IAM credentials to authorize requests, and
   * you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon
   * Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.CreateUserPoolClientError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUserPoolClient(
    request: AmazonCognitoIdentityProvider.CreateUserPoolClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateUserPoolClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateUserPoolClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateUserPoolClientSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.CreateUserPoolClientError,
      },
      options,
    );
  }

  /**
   * Create User Pool Domain
   *
   * @remarks
   * A user pool domain hosts managed login, an authorization server and web server for
   * authentication in your application. This operation creates a new user pool prefix domain or
   * custom domain and sets the managed login branding version. Set the branding version to 1 for
   * hosted UI (classic) or 2 for managed login. When you choose a custom domain, you must provide
   * an SSL certificate in the US East (N. Virginia) Amazon Web Services Region in your request.
   * Your prefix domain might take up to one minute to take effect. Your custom domain is online
   * within five minutes, but it can take up to one hour to distribute your SSL certificate. For
   * more information about adding a custom domain to your user pool, see Configuring a user pool
   * domain. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for
   * this API operation. For this operation, you must use IAM credentials to authorize requests, and
   * you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon
   * Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.CreateUserPoolDomainError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUserPoolDomain(
    request: AmazonCognitoIdentityProvider.CreateUserPoolDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.CreateUserPoolDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#CreateUserPoolDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateUserPoolDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.CreateUserPoolDomainError,
      },
      options,
    );
  }

  /**
   * Delete Group
   *
   * @remarks
   * Deletes a group from the specified user pool. When you delete a group, that group no longer
   * contributes to users' cognito:preferred_group or cognito:groups claims, and no longer influence
   * access-control decision that are based on group membership. For more information about user
   * pool groups, see Adding groups to a user pool. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DeleteGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteGroup(
    request: AmazonCognitoIdentityProvider.DeleteGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DeleteGroupError,
      },
      options,
    );
  }

  /**
   * Delete Identity Provider
   *
   * @remarks
   * Deletes a user pool identity provider (IdP). After you delete an IdP, users can no longer sign
   * in to your user pool through that IdP. For more information about user pool IdPs, see
   * Third-party IdP sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies
   * in requests for this API operation. For this operation, you must use IAM credentials to
   * authorize requests, and you must grant yourself the corresponding IAM permission in a policy.
   * Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools API and
   * user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DeleteIdentityProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIdentityProvider(
    request: AmazonCognitoIdentityProvider.DeleteIdentityProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteIdentityProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteIdentityProviderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DeleteIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Delete Resource Server
   *
   * @remarks
   * Deletes a resource server. After you delete a resource server, users can no longer generate
   * access tokens with scopes that are associate with that resource server. Resource servers are
   * associated with custom scopes and machine-to-machine (M2M) authorization. For more information,
   * see Access control with resource servers. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DeleteResourceServerError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteResourceServer(
    request: AmazonCognitoIdentityProvider.DeleteResourceServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteResourceServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteResourceServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteResourceServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DeleteResourceServerError,
      },
      options,
    );
  }

  /**
   * Delete User
   *
   * @remarks
   * Deletes the profile of the currently signed-in user. A deleted user profile can no longer be
   * used to sign in and can't be restored. Authorize this action with a signed-in user's access
   * token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you can't use IAM credentials to authorize requests, and you can't grant IAM
   * permissions in policies. For more information about authorization models in Amazon Cognito, see
   * Using the Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DeleteUserError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUser(
    request: AmazonCognitoIdentityProvider.DeleteUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DeleteUserError,
      },
      options,
    );
  }

  /**
   * Delete User Attributes
   *
   * @remarks
   * Deletes attributes from the currently signed-in user. For example, your application can submit
   * a request to this operation when a user wants to remove their birthdate attribute value.
   * Authorize this action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you can't use IAM
   * credentials to authorize requests, and you can't grant IAM permissions in policies. For more
   * information about authorization models in Amazon Cognito, see Using the Amazon Cognito user
   * pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DeleteUserAttributesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserAttributes(
    request: AmazonCognitoIdentityProvider.DeleteUserAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteUserAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteUserAttributesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DeleteUserAttributesError,
      },
      options,
    );
  }

  /**
   * Delete User Pool
   *
   * @remarks
   * Deletes a user pool. After you delete a user pool, users can no longer sign in to any
   * associated applications. When you delete a user pool, it's no longer visible or operational in
   * your Amazon Web Services account. Amazon Cognito retains deleted user pools in an inactive
   * state for 14 days, then begins a cleanup process that fully removes them from Amazon Web
   * Services systems. In case of accidental deletion, contact Amazon Web Services Support within 14
   * days for restoration assistance. Amazon Cognito begins full deletion of all resources from
   * deleted user pools after 14 days. In the case of large user pools, the cleanup process might
   * take significant additional time before all user data is permanently deleted.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DeleteUserPoolError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserPool(
    request: AmazonCognitoIdentityProvider.DeleteUserPoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteUserPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteUserPoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DeleteUserPoolError,
      },
      options,
    );
  }

  /**
   * Delete User Pool Client
   *
   * @remarks
   * Deletes a user pool app client. After you delete an app client, users can no longer sign in to
   * the associated application.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DeleteUserPoolClientError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserPoolClient(
    request: AmazonCognitoIdentityProvider.DeleteUserPoolClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserPoolClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteUserPoolClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteUserPoolClientSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DeleteUserPoolClientError,
      },
      options,
    );
  }

  /**
   * Delete User Pool Domain
   *
   * @remarks
   * Given a user pool ID and domain identifier, deletes a user pool domain. After you delete a user
   * pool domain, your managed login pages and authorization server are no longer available.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DeleteUserPoolDomainError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserPoolDomain(
    request: AmazonCognitoIdentityProvider.DeleteUserPoolDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DeleteUserPoolDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DeleteUserPoolDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteUserPoolDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DeleteUserPoolDomainError,
      },
      options,
    );
  }

  /**
   * Describe Identity Provider
   *
   * @remarks
   * Given a user pool ID and identity provider (IdP) name, returns details about the IdP.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DescribeIdentityProviderError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeIdentityProvider(
    request: AmazonCognitoIdentityProvider.DescribeIdentityProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeIdentityProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeIdentityProviderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DescribeIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Describe Resource Server
   *
   * @remarks
   * Describes a resource server. For more information about resource servers, see Access control
   * with resource servers.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DescribeResourceServerError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeResourceServer(
    request: AmazonCognitoIdentityProvider.DescribeResourceServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeResourceServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeResourceServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeResourceServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DescribeResourceServerError,
      },
      options,
    );
  }

  /**
   * Describe Risk Configuration
   *
   * @remarks
   * Given an app client or user pool ID where threat protection is configured, describes the risk
   * configuration. This operation returns details about adaptive authentication, compromised
   * credentials, and IP-address allow- and denylists. For more information about threat protection,
   * see Threat protection.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DescribeRiskConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRiskConfiguration(
    request: AmazonCognitoIdentityProvider.DescribeRiskConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeRiskConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeRiskConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRiskConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DescribeRiskConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe User Import Job
   *
   * @remarks
   * Describes a user import job. For more information about user CSV import, see Importing users
   * from a CSV file.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DescribeUserImportJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeUserImportJob(
    request: AmazonCognitoIdentityProvider.DescribeUserImportJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeUserImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeUserImportJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeUserImportJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DescribeUserImportJobError,
      },
      options,
    );
  }

  /**
   * Describe User Pool
   *
   * @remarks
   * Given a user pool ID, returns configuration information. This operation is useful when you want
   * to inspect an existing user pool and programmatically replicate the configuration to another
   * user pool. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests
   * for this API operation. For this operation, you must use IAM credentials to authorize requests,
   * and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing
   * Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool
   * endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DescribeUserPoolError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeUserPool(
    request: AmazonCognitoIdentityProvider.DescribeUserPoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeUserPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeUserPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeUserPoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DescribeUserPoolError,
      },
      options,
    );
  }

  /**
   * Describe User Pool Client
   *
   * @remarks
   * Given an app client ID, returns configuration information. This operation is useful when you
   * want to inspect an existing app client and programmatically replicate the configuration to
   * another app client. For more information about app clients, see App clients. Amazon Cognito
   * evaluates Identity and Access Management (IAM) policies in requests for this API operation. For
   * this operation, you must use IAM credentials to authorize requests, and you must grant yourself
   * the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API
   * Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DescribeUserPoolClientError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeUserPoolClient(
    request: AmazonCognitoIdentityProvider.DescribeUserPoolClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeUserPoolClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeUserPoolClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeUserPoolClientSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DescribeUserPoolClientError,
      },
      options,
    );
  }

  /**
   * Describe User Pool Domain
   *
   * @remarks
   * Given a user pool domain name, returns information about the domain configuration. This
   * operation doesn't return results when you query a prefix domain in a secondary Region. Prefix
   * domains are Region-specific and can only be described in the Region where they were created. To
   * describe a prefix domain for a replica user pool, make the request to the primary Region's
   * endpoint. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests
   * for this API operation. For this operation, you must use IAM credentials to authorize requests,
   * and you must grant yourself the corresponding IAM permission in a policy. Learn more Signing
   * Amazon Web Services API Requests Using the Amazon Cognito user pools API and user pool
   * endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.DescribeUserPoolDomainError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeUserPoolDomain(
    request: AmazonCognitoIdentityProvider.DescribeUserPoolDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.DescribeUserPoolDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeUserPoolDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeUserPoolDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.DescribeUserPoolDomainError,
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
   * @throws {@link AmazonCognitoIdentityProvider.ForgetDeviceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  forgetDevice(
    request: AmazonCognitoIdentityProvider.ForgetDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ForgetDeviceError> {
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
        errorFactory: AmazonCognitoIdentityProvider.ForgetDeviceError,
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
   * @throws {@link AmazonCognitoIdentityProvider.ForgotPasswordError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  forgotPassword(
    request: AmazonCognitoIdentityProvider.ForgotPasswordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ForgotPasswordError> {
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
        errorFactory: AmazonCognitoIdentityProvider.ForgotPasswordError,
      },
      options,
    );
  }

  /**
   * Get CSVHeader
   *
   * @remarks
   * Given a user pool ID, generates a comma-separated value (CSV) list populated with available
   * user attributes in the user pool. This list is the header for the CSV file that determines the
   * users in a user import job. Save the content of CSVHeader in the response as a .csv file and
   * populate it with the usernames and attributes of users that you want to import. For more
   * information about CSV user import, see Importing users from a CSV file. Amazon Cognito
   * evaluates Identity and Access Management (IAM) policies in requests for this API operation. For
   * this operation, you must use IAM credentials to authorize requests, and you must grant yourself
   * the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API
   * Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetCsvHeaderError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCsvHeader(
    request: AmazonCognitoIdentityProvider.GetCsvHeaderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetCsvHeaderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetCSVHeader"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCsvHeaderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetCsvHeaderError,
      },
      options,
    );
  }

  /**
   * Get Device
   *
   * @remarks
   * Given a device key, returns information about a remembered device for the current user. For
   * more information about device authentication, see Working with user devices in your user pool.
   * Authorize this action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you can't use IAM
   * credentials to authorize requests, and you can't grant IAM permissions in policies. For more
   * information about authorization models in Amazon Cognito, see Using the Amazon Cognito user
   * pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetDeviceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDevice(
    request: AmazonCognitoIdentityProvider.GetDeviceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetDeviceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetDevice"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDeviceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetDeviceError,
      },
      options,
    );
  }

  /**
   * Get Group
   *
   * @remarks
   * Given a user pool ID and a group name, returns information about the user group. For more
   * information about user pool groups, see Adding groups to a user pool. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetGroupError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getGroup(
    request: AmazonCognitoIdentityProvider.GetGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetGroupError,
      },
      options,
    );
  }

  /**
   * Get Identity Provider By Identifier
   *
   * @remarks
   * Given the identifier of an identity provider (IdP), for example examplecorp, returns
   * information about the user pool configuration for that IdP. For more information about IdPs,
   * see Third-party IdP sign-in.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIdentityProviderByIdentifier(
    request: AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetIdentityProviderByIdentifier"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetIdentityProviderByIdentifierSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetIdentityProviderByIdentifierError,
      },
      options,
    );
  }

  /**
   * Get Log Delivery Configuration
   *
   * @remarks
   * Given a user pool ID, returns the logging configuration. User pools can export message-delivery
   * error and threat-protection activity logs to external Amazon Web Services services. For more
   * information, see Exporting user pool logs. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLogDeliveryConfiguration(
    request: AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetLogDeliveryConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLogDeliveryConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetLogDeliveryConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Signing Certificate
   *
   * @remarks
   * Given a user pool ID, returns the signing certificate for SAML 2.0 federation. Issued
   * certificates are valid for 10 years from the date of issue. Amazon Cognito issues and assigns a
   * new signing certificate annually. This renewal process returns a new value in the response to
   * GetSigningCertificate, but doesn't invalidate the original certificate. For more information,
   * see Signing SAML requests. Amazon Cognito evaluates Identity and Access Management (IAM)
   * policies in requests for this API operation. For this operation, you must use IAM credentials
   * to authorize requests, and you must grant yourself the corresponding IAM permission in a
   * policy. Learn more Signing Amazon Web Services API Requests Using the Amazon Cognito user pools
   * API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetSigningCertificateError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSigningCertificate(
    request: AmazonCognitoIdentityProvider.GetSigningCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetSigningCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetSigningCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSigningCertificateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetSigningCertificateError,
      },
      options,
    );
  }

  /**
   * Get UICustomization
   *
   * @remarks
   * Given a user pool ID or app client, returns information about classic hosted UI branding that
   * you applied, if any. Returns user-pool level branding information if no app client branding is
   * applied, or if you don't specify an app client ID. Returns an empty object if you haven't
   * applied hosted UI branding to either the client or the user pool. For more information, see
   * Hosted UI (classic) branding.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetUiCustomizationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUiCustomization(
    request: AmazonCognitoIdentityProvider.GetUiCustomizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetUiCustomizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetUICustomization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetUiCustomizationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetUiCustomizationError,
      },
      options,
    );
  }

  /**
   * Get User
   *
   * @remarks
   * Gets user attributes and and MFA settings for the currently signed-in user. Authorize this
   * action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you can't use IAM
   * credentials to authorize requests, and you can't grant IAM permissions in policies. For more
   * information about authorization models in Amazon Cognito, see Using the Amazon Cognito user
   * pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetUserError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUser(
    request: AmazonCognitoIdentityProvider.GetUserRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetUserSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetUserError,
      },
      options,
    );
  }

  /**
   * Get User Attribute Verification Code
   *
   * @remarks
   * Given an attribute name, sends a user attribute verification code for the specified attribute
   * name to the currently signed-in user. Authorize this action with a signed-in user's access
   * token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you can't use IAM credentials to authorize requests, and you can't grant IAM
   * permissions in policies. For more information about authorization models in Amazon Cognito, see
   * Using the Amazon Cognito user pools API and user pool endpoints. This action might generate an
   * SMS text message. Starting June 1, 2021, US telecom carriers require you to register an
   * origination phone number before you can send SMS messages to US phone numbers. If you use SMS
   * text messages in Amazon Cognito, you must register a phone number with Amazon Pinpoint. Amazon
   * Cognito uses the registered number automatically. Otherwise, Amazon Cognito users who must
   * receive SMS messages might not be able to sign up, activate their accounts, or sign in. If you
   * have never used SMS text messages with Amazon Cognito or any other Amazon Web Services
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserAttributeVerificationCode(
    request: AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetUserAttributeVerificationCode"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetUserAttributeVerificationCodeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetUserAttributeVerificationCodeError,
      },
      options,
    );
  }

  /**
   * Get User Pool Mfa Config
   *
   * @remarks
   * Given a user pool ID, returns configuration for sign-in with WebAuthn authenticators and for
   * multi-factor authentication (MFA). This operation describes the following: The WebAuthn relying
   * party (RP) ID and user-verification settings. The required, optional, or disabled state of MFA
   * for all user pool users. The message templates for email and SMS MFA. The enabled or disabled
   * state of time-based one-time password (TOTP) MFA. Amazon Cognito evaluates Identity and Access
   * Management (IAM) policies in requests for this API operation. For this operation, you must use
   * IAM credentials to authorize requests, and you must grant yourself the corresponding IAM
   * permission in a policy. Learn more Signing Amazon Web Services API Requests Using the Amazon
   * Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserPoolMfaConfig(
    request: AmazonCognitoIdentityProvider.GetUserPoolMfaConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetUserPoolMfaConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetUserPoolMfaConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.GetUserPoolMfaConfigError,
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
   * @throws {@link AmazonCognitoIdentityProvider.GlobalSignOutError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  globalSignOut(
    request: AmazonCognitoIdentityProvider.GlobalSignOutRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.GlobalSignOutError> {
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
        errorFactory: AmazonCognitoIdentityProvider.GlobalSignOutError,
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
   * @throws {@link AmazonCognitoIdentityProvider.InitiateAuthError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  initiateAuth(
    request: AmazonCognitoIdentityProvider.InitiateAuthRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.InitiateAuthError> {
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
        errorFactory: AmazonCognitoIdentityProvider.InitiateAuthError,
      },
      options,
    );
  }

  /**
   * List Devices
   *
   * @remarks
   * Lists the devices that Amazon Cognito has registered to the currently signed-in user. For more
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
   * @throws {@link AmazonCognitoIdentityProvider.ListDevicesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDevices(
    request: AmazonCognitoIdentityProvider.ListDevicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListDevicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListDevices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDevicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListDevicesError,
      },
      options,
    );
  }

  /**
   * List Groups
   *
   * @remarks
   * Given a user pool ID, returns user pool groups and their details. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListGroupsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listGroups(
    request: AmazonCognitoIdentityProvider.ListGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListGroupsError,
      },
      options,
    );
  }

  /**
   * List Identity Providers
   *
   * @remarks
   * Given a user pool ID, returns information about configured identity providers (IdPs). For more
   * information about IdPs, see Third-party IdP sign-in. Amazon Cognito evaluates Identity and
   * Access Management (IAM) policies in requests for this API operation. For this operation, you
   * must use IAM credentials to authorize requests, and you must grant yourself the corresponding
   * IAM permission in a policy. Learn more Signing Amazon Web Services API Requests Using the
   * Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListIdentityProvidersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIdentityProviders(
    request: AmazonCognitoIdentityProvider.ListIdentityProvidersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListIdentityProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListIdentityProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIdentityProvidersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListIdentityProvidersError,
      },
      options,
    );
  }

  /**
   * List Resource Servers
   *
   * @remarks
   * Given a user pool ID, returns all resource servers and their details. For more information
   * about resource servers, see Access control with resource servers. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListResourceServersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listResourceServers(
    request: AmazonCognitoIdentityProvider.ListResourceServersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListResourceServersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListResourceServers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListResourceServersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListResourceServersError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists the tags that are assigned to an Amazon Cognito user pool. For more information, see
   * Tagging resources.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListTagsForResource2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource2(
    request: AmazonCognitoIdentityProvider.ListTagsForResource2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListTagsForResource2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListTagsForResource2Error,
      },
      options,
    );
  }

  /**
   * List User Import Jobs
   *
   * @remarks
   * Given a user pool ID, returns user import jobs and their details. Import jobs are retained in
   * user pool configuration so that you can stage, stop, start, review, and delete them. For more
   * information about user import, see Importing users from a CSV file. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListUserImportJobsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserImportJobs(
    request: AmazonCognitoIdentityProvider.ListUserImportJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUserImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListUserImportJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUserImportJobsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListUserImportJobsError,
      },
      options,
    );
  }

  /**
   * List User Pool Clients
   *
   * @remarks
   * Given a user pool ID, lists app clients. App clients are sets of rules for the access that you
   * want a user pool to grant to one application. For more information, see App clients. Amazon
   * Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListUserPoolClientsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserPoolClients(
    request: AmazonCognitoIdentityProvider.ListUserPoolClientsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUserPoolClientsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListUserPoolClients"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUserPoolClientsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListUserPoolClientsError,
      },
      options,
    );
  }

  /**
   * List User Pools
   *
   * @remarks
   * Lists user pools and their details in the current Amazon Web Services account. Amazon Cognito
   * evaluates Identity and Access Management (IAM) policies in requests for this API operation. For
   * this operation, you must use IAM credentials to authorize requests, and you must grant yourself
   * the corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API
   * Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListUserPoolsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserPools(
    request: AmazonCognitoIdentityProvider.ListUserPoolsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUserPoolsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListUserPools"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUserPoolsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListUserPoolsError,
      },
      options,
    );
  }

  /**
   * List Users
   *
   * @remarks
   * Given a user pool ID, returns a list of users and their basic details in a user pool. This
   * operation is eventually consistent. You might experience a delay before results are up-to-date.
   * To validate the existence or configuration of an individual user, use AdminGetUser. Amazon
   * Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListUsersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUsers(
    request: AmazonCognitoIdentityProvider.ListUsersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUsersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListUsers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUsersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListUsersError,
      },
      options,
    );
  }

  /**
   * List Users In Group
   *
   * @remarks
   * Given a user pool ID and a group name, returns a list of users in the group. For more
   * information about user pool groups, see Adding groups to a user pool. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.ListUsersInGroupError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUsersInGroup(
    request: AmazonCognitoIdentityProvider.ListUsersInGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ListUsersInGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#ListUsersInGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListUsersInGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.ListUsersInGroupError,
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
   * @throws {@link AmazonCognitoIdentityProvider.ResendConfirmationCodeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  resendConfirmationCode(
    request: AmazonCognitoIdentityProvider.ResendConfirmationCodeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.ResendConfirmationCodeError> {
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
        errorFactory: AmazonCognitoIdentityProvider.ResendConfirmationCodeError,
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
   * @throws {@link AmazonCognitoIdentityProvider.RespondToAuthChallengeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  respondToAuthChallenge(
    request: AmazonCognitoIdentityProvider.RespondToAuthChallengeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.RespondToAuthChallengeError> {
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
        errorFactory: AmazonCognitoIdentityProvider.RespondToAuthChallengeError,
      },
      options,
    );
  }

  /**
   * Revoke Token
   *
   * @remarks
   * Revokes all of the access tokens generated by, and at the same time as, the specified refresh
   * token. After a token is revoked, you can't use the revoked token to access Amazon Cognito user
   * APIs, or to authorize access to your resource server. Amazon Cognito doesn't evaluate Identity
   * and Access Management (IAM) policies in requests for this API operation. For this operation,
   * you can't use IAM credentials to authorize requests, and you can't grant IAM permissions in
   * policies. For more information about authorization models in Amazon Cognito, see Using the
   * Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.RevokeTokenError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  revokeToken(
    request: AmazonCognitoIdentityProvider.RevokeTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.RevokeTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#RevokeToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRevokeTokenSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.RevokeTokenError,
      },
      options,
    );
  }

  /**
   * Set Log Delivery Configuration
   *
   * @remarks
   * Sets up or modifies the logging configuration of a user pool. User pools can export user
   * notification logs and, when threat protection is active, user-activity logs. For more
   * information, see Exporting user pool logs.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setLogDeliveryConfiguration(
    request: AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SetLogDeliveryConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSetLogDeliveryConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.SetLogDeliveryConfigurationError,
      },
      options,
    );
  }

  /**
   * Set Risk Configuration
   *
   * @remarks
   * Configures threat protection for a user pool or app client. Sets configuration for the
   * following. Responses to risks with adaptive authentication Responses to vulnerable passwords
   * with compromised-credentials detection Notifications to users who have had risky activity
   * detected IP-address denylist and allowlist To set the risk configuration for the user pool to
   * defaults, send this request with only the UserPoolId parameter. To reset the threat protection
   * settings of an app client to be inherited from the user pool, send UserPoolId and ClientId
   * parameters only. To change threat protection to audit-only or off, update the value of
   * UserPoolAddOns in an UpdateUserPool request. To activate this setting, your user pool must be
   * on the Plus tier. In secondary regions for user pools with multi-region replication, only the
   * SourceARN and From attributes of NotifyConfiguration can be modified to configure
   * region-specific SES integration. All other risk configuration settings must match the existing
   * values to maintain consistency across replicas.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.SetRiskConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setRiskConfiguration(
    request: AmazonCognitoIdentityProvider.SetRiskConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetRiskConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SetRiskConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetRiskConfigurationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.SetRiskConfigurationError,
      },
      options,
    );
  }

  /**
   * Set UICustomization
   *
   * @remarks
   * Configures UI branding settings for domains with the hosted UI (classic) branding version. Your
   * user pool must have a domain. Configure a domain with . Set the default configuration for all
   * clients with a ClientId of ALL. When the ClientId value is an app client ID, the settings you
   * pass in this request apply to that app client and override the default ALL configuration.
   * Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.SetUiCustomizationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setUiCustomization(
    request: AmazonCognitoIdentityProvider.SetUiCustomizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetUiCustomizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SetUICustomization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetUiCustomizationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.SetUiCustomizationError,
      },
      options,
    );
  }

  /**
   * Set User MFAPreference
   *
   * @remarks
   * Set the user's multi-factor authentication (MFA) method preference, including which MFA factors
   * are activated and if any are preferred. Only one factor can be set as preferred. The preferred
   * MFA factor will be used to authenticate a user if multiple factors are activated. If multiple
   * options are activated and no preference is set, a challenge to choose an MFA option will be
   * returned during sign-in. If an MFA type is activated for a user, the user will be prompted for
   * MFA during all sign-in attempts unless device tracking is turned on and the device has been
   * trusted. If you want MFA to be applied selectively based on the assessed risk level of sign-in
   * attempts, deactivate MFA for users and turn on Adaptive Authentication for the user pool.
   * Authorize this action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you can't use IAM
   * credentials to authorize requests, and you can't grant IAM permissions in policies. For more
   * information about authorization models in Amazon Cognito, see Using the Amazon Cognito us
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.SetUserMfaPreferenceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setUserMfaPreference(
    request: AmazonCognitoIdentityProvider.SetUserMfaPreferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetUserMfaPreferenceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SetUserMFAPreference"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetUserMfaPreferenceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.SetUserMfaPreferenceError,
      },
      options,
    );
  }

  /**
   * Set User Pool Mfa Config
   *
   * @remarks
   * Sets user pool multi-factor authentication (MFA) and passkey configuration. For more
   * information about user pool MFA, see Adding MFA. For more information about WebAuthn passkeys
   * see Authentication flows. This action might generate an SMS text message. Starting June 1,
   * 2021, US telecom carriers require you to register an origination phone number before you can
   * send SMS messages to US phone numbers. If you use SMS text messages in Amazon Cognito, you must
   * register a phone number with Amazon Pinpoint. Amazon Cognito uses the registered number
   * automatically. Otherwise, Amazon Cognito users who must receive SMS messages might not be able
   * to sign up, activate their accounts, or sign in. If you have never used SMS text messages with
   * Amazon Cognito or any other Amazon Web Services service, Amazon Simple Notification Service
   * might place your account in the SMS sandbox. In sandbox mode , you can send messages only to
   * verified phone numbers. After you test your app while in the sandbox environment, you can move
   * out of the sandbox and into production. For more information, see SMS message settings for
   * Amazon Cognito user pools in the Amazon Cognito Developer Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setUserPoolMfaConfig(
    request: AmazonCognitoIdentityProvider.SetUserPoolMfaConfigRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SetUserPoolMfaConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetUserPoolMfaConfigSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.SetUserPoolMfaConfigError,
      },
      options,
    );
  }

  /**
   * Set User Settings
   *
   * @remarks
   * This action is no longer supported. You can use it to configure only SMS MFA. You can't use it
   * to configure time-based one-time password (TOTP) software token or email MFA. Authorize this
   * action with a signed-in user's access token. It must include the scope
   * aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate Identity and Access Management
   * (IAM) policies in requests for this API operation. For this operation, you can't use IAM
   * credentials to authorize requests, and you can't grant IAM permissions in policies. For more
   * information about authorization models in Amazon Cognito, see Using the Amazon Cognito user
   * pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.SetUserSettingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setUserSettings(
    request: AmazonCognitoIdentityProvider.SetUserSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.SetUserSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#SetUserSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetUserSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.SetUserSettingsError,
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
   * @throws {@link AmazonCognitoIdentityProvider.SignUpError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  signUp(
    request: AmazonCognitoIdentityProvider.SignUpRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.SignUpError> {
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
        errorFactory: AmazonCognitoIdentityProvider.SignUpError,
      },
      options,
    );
  }

  /**
   * Start User Import Job
   *
   * @remarks
   * Instructs your user pool to start importing users from a CSV file that contains their usernames
   * and attributes. For more information about importing users from a CSV file, see Importing users
   * from a CSV file.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.StartUserImportJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startUserImportJob(
    request: AmazonCognitoIdentityProvider.StartUserImportJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.StartUserImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#StartUserImportJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartUserImportJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.StartUserImportJobError,
      },
      options,
    );
  }

  /**
   * Stop User Import Job
   *
   * @remarks
   * Instructs your user pool to stop a running job that's importing users from a CSV file that
   * contains their usernames and attributes. For more information about importing users from a CSV
   * file, see Importing users from a CSV file.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.StopUserImportJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopUserImportJob(
    request: AmazonCognitoIdentityProvider.StopUserImportJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.StopUserImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#StopUserImportJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopUserImportJobSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.StopUserImportJobError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Assigns a set of tags to an Amazon Cognito user pool. A tag is a label that you can use to
   * categorize and manage user pools in different ways, such as by purpose, owner, environment, or
   * other criteria. Each tag consists of a key and value, both of which you define. A key is a
   * general category for more specific values. For example, if you have two versions of a user
   * pool, one for testing and another for production, you might assign an Environment tag key to
   * both user pools. The value of this key might be Test for one user pool, and Production for the
   * other. Tags are useful for cost tracking and access control. You can activate your tags so that
   * they appear on the Billing and Cost Management console, where you can track the costs
   * associated with your user pools. In an Identity and Access Management policy, you can constrain
   * permissions for user pools based on specific tags or tag values. You can use this action up to
   * 5 times per second, per account. A user pool can have as many as 50 tags.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.TagResource2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource2(
    request: AmazonCognitoIdentityProvider.TagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.TagResource2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.TagResource2Error,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Given tag IDs that you previously assigned to a user pool, removes them.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UntagResource2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource2(
    request: AmazonCognitoIdentityProvider.UntagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UntagResource2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UntagResource2Error,
      },
      options,
    );
  }

  /**
   * Update Auth Event Feedback
   *
   * @remarks
   * Provides the feedback for an authentication event generated by threat protection features. The
   * user's response indicates that you think that the event either was from a valid user or was an
   * unwanted authentication attempt. This feedback improves the risk evaluation decision for the
   * user pool as part of Amazon Cognito threat protection. To activate this setting, your user pool
   * must be on the Plus tier. This operation requires a FeedbackToken that Amazon Cognito generates
   * and adds to notification emails when users have potentially suspicious authentication events.
   * Users invoke this operation when they select the link that corresponds to
   * {one-click-link-valid} or {one-click-link-invalid} in your notification template. Because
   * FeedbackToken is a required parameter, you can't make requests to UpdateAuthEventFeedback
   * without the contents of the notification email message. Amazon Cognito doesn't evaluate
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you can't use IAM credentials to authorize requests, and you can't grant IAM
   * permissions in policies. For more information about authorization models in Amazon Cognito, see
   * Using the Amaz
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAuthEventFeedback(
    request: AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateAuthEventFeedback"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateAuthEventFeedbackSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateAuthEventFeedbackError,
      },
      options,
    );
  }

  /**
   * Update Device Status
   *
   * @remarks
   * Updates the status of a the currently signed-in user's device so that it is marked as
   * remembered or not remembered for the purpose of device authentication. Device authentication is
   * a "remember me" mechanism that silently completes sign-in from trusted devices with a device
   * key instead of a user-provided MFA code. This operation changes the status of a device without
   * deleting it, so you can enable it again later. For more information about device
   * authentication, see Working with devices. Authorize this action with a signed-in user's access
   * token. It must include the scope aws.cognito.signin.user.admin. Amazon Cognito doesn't evaluate
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you can't use IAM credentials to authorize requests, and you can't grant IAM
   * permissions in policies. For more information about authorization models in Amazon Cognito, see
   * Using the Amazon Cognito user pools API and user pool endpoints.
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateDeviceStatusError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDeviceStatus(
    request: AmazonCognitoIdentityProvider.UpdateDeviceStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateDeviceStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateDeviceStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDeviceStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateDeviceStatusError,
      },
      options,
    );
  }

  /**
   * Update Group
   *
   * @remarks
   * Given the name of a user pool group, updates any of the properties for precedence, IAM role, or
   * description. For more information about user pool groups, see Adding groups to a user pool.
   * Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API
   * operation. For this operation, you must use IAM credentials to authorize requests, and you must
   * grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon Web
   * Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateGroup(
    request: AmazonCognitoIdentityProvider.UpdateGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateGroupError,
      },
      options,
    );
  }

  /**
   * Update Identity Provider
   *
   * @remarks
   * Modifies the configuration and trust relationship between a third-party identity provider (IdP)
   * and a user pool. Amazon Cognito accepts sign-in with third-party identity providers through
   * managed login and OIDC relying-party libraries. For more information, see Third-party IdP
   * sign-in. Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for
   * this API operation. For this operation, you must use IAM credentials to authorize requests, and
   * you must grant yourself the corresponding IAM permission in a policy. Learn more Signing Amazon
   * Web Services API Requests Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateIdentityProviderError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateIdentityProvider(
    request: AmazonCognitoIdentityProvider.UpdateIdentityProviderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateIdentityProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateIdentityProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateIdentityProviderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateIdentityProviderError,
      },
      options,
    );
  }

  /**
   * Update Resource Server
   *
   * @remarks
   * Updates the name and scopes of a resource server. All other fields are read-only. For more
   * information about resource servers, see Access control with resource servers. If you don't
   * provide a value for an attribute, it is set to the default value. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateResourceServerError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateResourceServer(
    request: AmazonCognitoIdentityProvider.UpdateResourceServerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateResourceServerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateResourceServer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateResourceServerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateResourceServerError,
      },
      options,
    );
  }

  /**
   * Update User Attributes
   *
   * @remarks
   * Updates the currently signed-in user's attributes. To delete an attribute from the user, submit
   * the attribute in your API request with a blank value. For custom attributes, you must add a
   * custom: prefix to the attribute name, for example custom:department. Authorize this action with
   * a signed-in user's access token. It must include the scope aws.cognito.signin.user.admin.
   * Amazon Cognito doesn't evaluate Identity and Access Management (IAM) policies in requests for
   * this API operation. For this operation, you can't use IAM credentials to authorize requests,
   * and you can't grant IAM permissions in policies. For more information about authorization
   * models in Amazon Cognito, see Using the Amazon Cognito user pools API and user pool endpoints.
   * This action might generate an SMS text message. Starting June 1, 2021, US telecom carriers
   * require you to register an origination phone number before you can send SMS messages to US
   * phone numbers. If you use SMS text messages in Amazon Cognito, you must register a phone number
   * with Amazon Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise,
   * Amazon Cognito users who must receive SMS messages might not be able to sign up, activ
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateUserAttributesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserAttributes(
    request: AmazonCognitoIdentityProvider.UpdateUserAttributesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateUserAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateUserAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateUserAttributesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateUserAttributesError,
      },
      options,
    );
  }

  /**
   * Update User Pool
   *
   * @remarks
   * Updates the configuration of a user pool. To avoid setting parameters to Amazon Cognito
   * defaults, construct this API request to pass the existing configuration of your user pool,
   * modified to include the changes that you want to make. If you don't provide a value for an
   * attribute, Amazon Cognito sets it to its default value. In secondary regions for user pools
   * with multi-region replication, regional configurations for email, SMS, Lambda functions, and
   * tags can be updated. Both global and regional settings must be provided as inputs, with global
   * settings required to match existing values to maintain consistency across replicas. This action
   * might generate an SMS text message. Starting June 1, 2021, US telecom carriers require you to
   * register an origination phone number before you can send SMS messages to US phone numbers. If
   * you use SMS text messages in Amazon Cognito, you must register a phone number with Amazon
   * Pinpoint. Amazon Cognito uses the registered number automatically. Otherwise, Amazon Cognito
   * users who must receive SMS messages might not be able to sign up, activate their accounts, or
   * sign in. If you have never used SMS text messages with Amazon Cognito or any other Amazon
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateUserPoolError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserPool(
    request: AmazonCognitoIdentityProvider.UpdateUserPoolRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateUserPoolError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateUserPool"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateUserPoolSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateUserPoolError,
      },
      options,
    );
  }

  /**
   * Update User Pool Client
   *
   * @remarks
   * Given a user pool app client ID, updates the configuration. To avoid setting parameters to
   * Amazon Cognito defaults, construct this API request to pass the existing configuration of your
   * app client, modified to include the changes that you want to make. If you don't provide a value
   * for an attribute, Amazon Cognito sets it to its default value. Unlike app clients created in
   * the console, Amazon Cognito doesn't automatically assign a branding style to app clients that
   * you configure with this API operation. Managed login and classic hosted UI pages aren't
   * available for your client until after you apply a branding style. Amazon Cognito evaluates
   * Identity and Access Management (IAM) policies in requests for this API operation. For this
   * operation, you must use IAM credentials to authorize requests, and you must grant yourself the
   * corresponding IAM permission in a policy. Learn more Signing Amazon Web Services API Requests
   * Using the Amazon Cognito user pools API and user pool endpoints
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateUserPoolClientError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserPoolClient(
    request: AmazonCognitoIdentityProvider.UpdateUserPoolClientRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateUserPoolClientError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateUserPoolClient"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateUserPoolClientSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateUserPoolClientError,
      },
      options,
    );
  }

  /**
   * Update User Pool Domain
   *
   * @remarks
   * A user pool domain hosts managed login, an authorization server and web server for
   * authentication in your application. This operation updates the branding version for user pool
   * domains between 1 for hosted UI (classic) and 2 for managed login. It also updates the SSL
   * certificate for user pool custom domains. Changes to the domain branding version take up to one
   * minute to take effect for a prefix domain and up to five minutes for a custom domain. This
   * operation doesn't change the name of your user pool domain. To change your domain, delete it
   * with DeleteUserPoolDomain and create a new domain with CreateUserPoolDomain. You can pass the
   * ARN of a new Certificate Manager certificate in this request. Typically, ACM certificates
   * automatically renew and you user pool can continue to use the same ARN. But if you generate a
   * new certificate for your custom domain name, replace the original configuration with the new
   * ARN in this request. ACM certificates for custom domains must be in the US East (N. Virginia)
   * Amazon Web Services Region. After you submit your request, Amazon Cognito requires up to 1 hour
   * to distribute your new certificate to your custom domain. For more information about adding
   *
   * @returns Success
   *
   * @throws {@link AmazonCognitoIdentityProvider.UpdateUserPoolDomainError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserPoolDomain(
    request: AmazonCognitoIdentityProvider.UpdateUserPoolDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.UpdateUserPoolDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#UpdateUserPoolDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateUserPoolDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonCognitoIdentityProvider.UpdateUserPoolDomainError,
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
   * @throws {@link AmazonCognitoIdentityProvider.VerifySoftwareTokenError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifySoftwareToken(
    request: AmazonCognitoIdentityProvider.VerifySoftwareTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.VerifySoftwareTokenError> {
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
        errorFactory: AmazonCognitoIdentityProvider.VerifySoftwareTokenError,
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
   * @throws {@link AmazonCognitoIdentityProvider.VerifyUserAttributeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCognitoError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  verifyUserAttribute(
    request: AmazonCognitoIdentityProvider.VerifyUserAttributeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonCognitoIdentityProvider.VerifyUserAttributeError> {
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
        errorFactory: AmazonCognitoIdentityProvider.VerifyUserAttributeError,
      },
      options,
    );
  }
}

export namespace AmazonCognitoIdentityProvider {
  export type AddCustomAttributesRequestParams = {
    xAmzTarget: XAmzTargetAmazonCognitoIdentityProviderAmazonCognitoIdentityProviderApi;
  };

  export class AddCustomAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddCustomAttributesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminAddUserToGroupRequestParams = {
    xAmzTarget: XAmzTargetAdminAddUserToGroup;
  };

  export class AdminAddUserToGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminAddUserToGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminConfirmSignUpRequestParams = {
    xAmzTarget: XAmzTargetAdminConfirmSignUp;
  };

  export class AdminConfirmSignUpError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminConfirmSignUpError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminCreateUserRequestParams = {
    xAmzTarget: XAmzTargetAdminCreateUser;
  };

  export class AdminCreateUserError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminCreateUserError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDeleteUserRequestParams = {
    xAmzTarget: XAmzTargetAdminDeleteUser;
  };

  export class AdminDeleteUserError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDeleteUserError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDeleteUserAttributesRequestParams = {
    xAmzTarget: XAmzTargetAdminDeleteUserAttributes;
  };

  export class AdminDeleteUserAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDeleteUserAttributesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDisableProviderForUserRequestParams = {
    xAmzTarget: XAmzTargetAdminDisableProviderForUser;
  };

  export class AdminDisableProviderForUserError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDisableProviderForUserError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminDisableUserRequestParams = {
    xAmzTarget: XAmzTargetAdminDisableUser;
  };

  export class AdminDisableUserError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminDisableUserError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminEnableUserRequestParams = {
    xAmzTarget: XAmzTargetAdminEnableUser;
  };

  export class AdminEnableUserError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminEnableUserError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminForgetDeviceRequestParams = {
    xAmzTarget: XAmzTargetAdminForgetDevice;
  };

  export class AdminForgetDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminForgetDeviceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminGetDeviceRequestParams = {
    xAmzTarget: XAmzTargetAdminGetDevice;
  };

  export class AdminGetDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminGetDeviceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminGetUserRequestParams = {
    xAmzTarget: XAmzTargetAdminGetUser;
  };

  export class AdminGetUserError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminGetUserError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminInitiateAuthRequestParams = {
    xAmzTarget: XAmzTargetAdminInitiateAuth;
  };

  export class AdminInitiateAuthError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminInitiateAuthError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminLinkProviderForUserRequestParams = {
    xAmzTarget: XAmzTargetAdminLinkProviderForUser;
  };

  export class AdminLinkProviderForUserError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminLinkProviderForUserError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminListDevicesRequestParams = {
    xAmzTarget: XAmzTargetAdminListDevices;
  };

  export class AdminListDevicesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminListDevicesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminListGroupsForUserRequestParams = {
    xAmzTarget: XAmzTargetAdminListGroupsForUser;
  };

  export class AdminListGroupsForUserError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminListGroupsForUserError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminListUserAuthEventsRequestParams = {
    xAmzTarget: XAmzTargetAdminListUserAuthEvents;
  };

  export class AdminListUserAuthEventsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminListUserAuthEventsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminRemoveUserFromGroupRequestParams = {
    xAmzTarget: XAmzTargetAdminRemoveUserFromGroup;
  };

  export class AdminRemoveUserFromGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminRemoveUserFromGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminResetUserPasswordRequestParams = {
    xAmzTarget: XAmzTargetAdminResetUserPassword;
  };

  export class AdminResetUserPasswordError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminResetUserPasswordError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminRespondToAuthChallengeRequestParams = {
    xAmzTarget: XAmzTargetAdminRespondToAuthChallenge;
  };

  export class AdminRespondToAuthChallengeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminRespondToAuthChallengeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminSetUserMfaPreferenceRequestParams = {
    xAmzTarget: XAmzTargetAdminSetUserMfaPreference;
  };

  export class AdminSetUserMfaPreferenceError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminSetUserMfaPreferenceError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type AdminSetUserPasswordRequestParams = {
    xAmzTarget: XAmzTargetAdminSetUserPassword;
  };

  export class AdminSetUserPasswordError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminSetUserPasswordError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminSetUserSettingsRequestParams = {
    xAmzTarget: XAmzTargetAdminSetUserSettings;
  };

  export class AdminSetUserSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminSetUserSettingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type AdminUpdateAuthEventFeedbackRequestParams = {
    xAmzTarget: XAmzTargetAdminUpdateAuthEventFeedback;
  };

  export class AdminUpdateAuthEventFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminUpdateAuthEventFeedbackError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminUpdateDeviceStatusRequestParams = {
    xAmzTarget: XAmzTargetAdminUpdateDeviceStatus;
  };

  export class AdminUpdateDeviceStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminUpdateDeviceStatusError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminUpdateUserAttributesRequestParams = {
    xAmzTarget: XAmzTargetAdminUpdateUserAttributes;
  };

  export class AdminUpdateUserAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminUpdateUserAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AdminUserGlobalSignOutRequestParams = {
    xAmzTarget: XAmzTargetAdminUserGlobalSignOut;
  };

  export class AdminUserGlobalSignOutError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AdminUserGlobalSignOutError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type AssociateSoftwareTokenRequestParams = {
    xAmzTarget: XAmzTargetAssociateSoftwareToken;
  };

  export class AssociateSoftwareTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateSoftwareTokenError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ChangePasswordRequestParams = {
    xAmzTarget: XAmzTargetChangePassword;
  };

  export class ChangePasswordError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ChangePasswordError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmDeviceRequestParams = {
    xAmzTarget: XAmzTargetConfirmDevice;
  };

  export class ConfirmDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmDeviceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmForgotPasswordRequestParams = {
    xAmzTarget: XAmzTargetConfirmForgotPassword;
  };

  export class ConfirmForgotPasswordError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmForgotPasswordError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ConfirmSignUpRequestParams = {
    xAmzTarget: XAmzTargetConfirmSignUp;
  };

  export class ConfirmSignUpError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfirmSignUpError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateGroupRequestParams = {
    xAmzTarget: XAmzTargetCreateGroup;
  };

  export class CreateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateIdentityProviderRequestParams = {
    xAmzTarget: XAmzTargetCreateIdentityProvider;
  };

  export class CreateIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIdentityProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateResourceServerRequestParams = {
    xAmzTarget: XAmzTargetCreateResourceServer;
  };

  export class CreateResourceServerError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateResourceServerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateUserImportJobRequestParams = {
    xAmzTarget: XAmzTargetCreateUserImportJob;
  };

  export class CreateUserImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserImportJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateUserPoolRequestParams = {
    xAmzTarget: XAmzTargetCreateUserPool;
  };

  export class CreateUserPoolError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserPoolError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateUserPoolClientRequestParams = {
    xAmzTarget: XAmzTargetCreateUserPoolClient;
  };

  export class CreateUserPoolClientError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserPoolClientError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type CreateUserPoolDomainRequestParams = {
    xAmzTarget: XAmzTargetCreateUserPoolDomain;
  };

  export class CreateUserPoolDomainError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserPoolDomainError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGroupRequestParams = {
    xAmzTarget: XAmzTargetDeleteGroup;
  };

  export class DeleteGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteIdentityProviderRequestParams = {
    xAmzTarget: XAmzTargetDeleteIdentityProvider;
  };

  export class DeleteIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIdentityProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteResourceServerRequestParams = {
    xAmzTarget: XAmzTargetDeleteResourceServer;
  };

  export class DeleteResourceServerError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteResourceServerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserRequestParams = {
    xAmzTarget: XAmzTargetDeleteUser;
  };

  export class DeleteUserError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserAttributesRequestParams = {
    xAmzTarget: XAmzTargetDeleteUserAttributes;
  };

  export class DeleteUserAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserAttributesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserPoolRequestParams = {
    xAmzTarget: XAmzTargetDeleteUserPool;
  };

  export class DeleteUserPoolError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserPoolError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserPoolClientRequestParams = {
    xAmzTarget: XAmzTargetDeleteUserPoolClient;
  };

  export class DeleteUserPoolClientError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserPoolClientError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteUserPoolDomainRequestParams = {
    xAmzTarget: XAmzTargetDeleteUserPoolDomain;
  };

  export class DeleteUserPoolDomainError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserPoolDomainError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeIdentityProviderRequestParams = {
    xAmzTarget: XAmzTargetDescribeIdentityProvider;
  };

  export class DescribeIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeIdentityProviderError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeResourceServerRequestParams = {
    xAmzTarget: XAmzTargetDescribeResourceServer;
  };

  export class DescribeResourceServerError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeResourceServerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRiskConfigurationRequestParams = {
    xAmzTarget: XAmzTargetDescribeRiskConfiguration;
  };

  export class DescribeRiskConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRiskConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeUserImportJobRequestParams = {
    xAmzTarget: XAmzTargetDescribeUserImportJob;
  };

  export class DescribeUserImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserImportJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeUserPoolRequestParams = {
    xAmzTarget: XAmzTargetDescribeUserPool;
  };

  export class DescribeUserPoolError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserPoolError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeUserPoolClientRequestParams = {
    xAmzTarget: XAmzTargetDescribeUserPoolClient;
  };

  export class DescribeUserPoolClientError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserPoolClientError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DescribeUserPoolDomainRequestParams = {
    xAmzTarget: XAmzTargetDescribeUserPoolDomain;
  };

  export class DescribeUserPoolDomainError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserPoolDomainError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ForgetDeviceRequestParams = {
    xAmzTarget: XAmzTargetForgetDevice;
  };

  export class ForgetDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ForgetDeviceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ForgotPasswordRequestParams = {
    xAmzTarget: XAmzTargetForgotPassword;
  };

  export class ForgotPasswordError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ForgotPasswordError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetCsvHeaderRequestParams = {
    xAmzTarget: XAmzTargetGetCsvHeader;
  };

  export class GetCsvHeaderError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCsvHeaderError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetDeviceRequestParams = {
    xAmzTarget: XAmzTargetGetDevice;
  };

  export class GetDeviceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDeviceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetGroupRequestParams = {
    xAmzTarget: XAmzTargetGetGroup;
  };

  export class GetGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetIdentityProviderByIdentifierRequestParams = {
    xAmzTarget: XAmzTargetGetIdentityProviderByIdentifier;
  };

  export class GetIdentityProviderByIdentifierError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdentityProviderByIdentifierError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetLogDeliveryConfigurationRequestParams = {
    xAmzTarget: XAmzTargetGetLogDeliveryConfiguration;
  };

  export class GetLogDeliveryConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLogDeliveryConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetSigningCertificateRequestParams = {
    xAmzTarget: XAmzTargetGetSigningCertificate;
  };

  export class GetSigningCertificateError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSigningCertificateError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetUiCustomizationRequestParams = {
    xAmzTarget: XAmzTargetGetUiCustomization;
  };

  export class GetUiCustomizationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUiCustomizationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetUserRequestParams = {
    xAmzTarget: XAmzTargetGetUser;
  };

  export class GetUserError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetUserAttributeVerificationCodeRequestParams = {
    xAmzTarget: XAmzTargetGetUserAttributeVerificationCode;
  };

  export class GetUserAttributeVerificationCodeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserAttributeVerificationCodeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetUserPoolMfaConfigRequestParams = {
    xAmzTarget: XAmzTargetGetUserPoolMfaConfig;
  };

  export class GetUserPoolMfaConfigError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserPoolMfaConfigError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GlobalSignOutRequestParams = {
    xAmzTarget: XAmzTargetGlobalSignOut;
  };

  export class GlobalSignOutError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GlobalSignOutError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type InitiateAuthRequestParams = {
    xAmzTarget: XAmzTargetInitiateAuth;
  };

  export class InitiateAuthError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<InitiateAuthError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListDevicesRequestParams = {
    xAmzTarget: XAmzTargetListDevices;
  };

  export class ListDevicesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDevicesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListGroupsRequestParams = {
    xAmzTarget: XAmzTargetListGroups;
  };

  export class ListGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListIdentityProvidersRequestParams = {
    xAmzTarget: XAmzTargetListIdentityProviders;
  };

  export class ListIdentityProvidersError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdentityProvidersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListResourceServersRequestParams = {
    xAmzTarget: XAmzTargetListResourceServers;
  };

  export class ListResourceServersError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceServersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResource2Request = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResource2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListUserImportJobsRequestParams = {
    xAmzTarget: XAmzTargetListUserImportJobs;
  };

  export class ListUserImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserImportJobsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListUserPoolClientsRequestParams = {
    xAmzTarget: XAmzTargetListUserPoolClients;
  };

  export class ListUserPoolClientsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserPoolClientsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListUserPoolsRequestParams = {
    xAmzTarget: XAmzTargetListUserPools;
  };

  export class ListUserPoolsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserPoolsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListUsersRequestParams = {
    xAmzTarget: XAmzTargetListUsers;
  };

  export class ListUsersError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUsersError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListUsersInGroupRequestParams = {
    xAmzTarget: XAmzTargetListUsersInGroup;
  };

  export class ListUsersInGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUsersInGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ResendConfirmationCodeRequestParams = {
    xAmzTarget: XAmzTargetResendConfirmationCode;
  };

  export class ResendConfirmationCodeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ResendConfirmationCodeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type RespondToAuthChallengeRequestParams = {
    xAmzTarget: XAmzTargetRespondToAuthChallenge;
  };

  export class RespondToAuthChallengeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RespondToAuthChallengeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type RevokeTokenRequestParams = {
    xAmzTarget: XAmzTargetRevokeToken;
  };

  export class RevokeTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error429", undefined>
      | Declared<"error401", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeTokenError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type SetLogDeliveryConfigurationRequestParams = {
    xAmzTarget: XAmzTargetSetLogDeliveryConfiguration;
  };

  export class SetLogDeliveryConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetLogDeliveryConfigurationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SetRiskConfigurationRequestParams = {
    xAmzTarget: XAmzTargetSetRiskConfiguration;
  };

  export class SetRiskConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetRiskConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SetUiCustomizationRequestParams = {
    xAmzTarget: XAmzTargetSetUiCustomization;
  };

  export class SetUiCustomizationError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetUiCustomizationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SetUserMfaPreferenceRequestParams = {
    xAmzTarget: XAmzTargetSetUserMfaPreference;
  };

  export class SetUserMfaPreferenceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetUserMfaPreferenceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SetUserPoolMfaConfigRequestParams = {
    xAmzTarget: XAmzTargetSetUserPoolMfaConfig;
  };

  export class SetUserPoolMfaConfigError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetUserPoolMfaConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type SetUserSettingsRequestParams = {
    xAmzTarget: XAmzTargetSetUserSettings;
  };

  export class SetUserSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetUserSettingsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SignUpRequestParams = {
    xAmzTarget: XAmzTargetSignUp;
  };

  export class SignUpError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SignUpError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StartUserImportJobRequestParams = {
    xAmzTarget: XAmzTargetStartUserImportJob;
  };

  export class StartUserImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartUserImportJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StopUserImportJobRequestParams = {
    xAmzTarget: XAmzTargetStopUserImportJob;
  };

  export class StopUserImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopUserImportJobError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type TagResource2Request = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UntagResource2Request = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource2Error> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAuthEventFeedbackRequestParams = {
    xAmzTarget: XAmzTargetUpdateAuthEventFeedback;
  };

  export class UpdateAuthEventFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAuthEventFeedbackError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDeviceStatusRequestParams = {
    xAmzTarget: XAmzTargetUpdateDeviceStatus;
  };

  export class UpdateDeviceStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDeviceStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateGroupRequestParams = {
    xAmzTarget: XAmzTargetUpdateGroup;
  };

  export class UpdateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGroupError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateIdentityProviderRequestParams = {
    xAmzTarget: XAmzTargetUpdateIdentityProvider;
  };

  export class UpdateIdentityProviderError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIdentityProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateResourceServerRequestParams = {
    xAmzTarget: XAmzTargetUpdateResourceServer;
  };

  export class UpdateResourceServerError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateResourceServerError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateUserAttributesRequestParams = {
    xAmzTarget: XAmzTargetUpdateUserAttributes;
  };

  export class UpdateUserAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserAttributesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateUserPoolRequestParams = {
    xAmzTarget: XAmzTargetUpdateUserPool;
  };

  export class UpdateUserPoolError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserPoolError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateUserPoolClientRequestParams = {
    xAmzTarget: XAmzTargetUpdateUserPoolClient;
  };

  export class UpdateUserPoolClientError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserPoolClientError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateUserPoolDomainRequestParams = {
    xAmzTarget: XAmzTargetUpdateUserPoolDomain;
  };

  export class UpdateUserPoolDomainError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserPoolDomainError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type VerifySoftwareTokenRequestParams = {
    xAmzTarget: XAmzTargetVerifySoftwareToken;
  };

  export class VerifySoftwareTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifySoftwareTokenError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type VerifyUserAttributeRequestParams = {
    xAmzTarget: XAmzTargetVerifyUserAttribute;
  };

  export class VerifyUserAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifyUserAttributeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
