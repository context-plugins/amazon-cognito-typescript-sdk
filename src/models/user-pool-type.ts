import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountRecoverySettingTypeSchema,
  type AccountRecoverySettingType,
} from "./account-recovery-setting-type.js";
import { acrLevelConfigTypeSchema, type AcrLevelConfigType } from "./acr-level-config-type.js";
import {
  adminCreateUserConfigTypeSchema,
  type AdminCreateUserConfigType,
} from "./admin-create-user-config-type.js";
import { aliasAttributeSchema, type AliasAttribute } from "./alias-attribute.js";
import { autoVerifiedAttributeSchema, type AutoVerifiedAttribute } from "./auto-verified-attribute.js";
import { deletionProtectionSchema, type DeletionProtection } from "./deletion-protection.js";
import { deviceConfigurationTypeSchema, type DeviceConfigurationType } from "./device-configuration-type.js";
import { emailConfigurationTypeSchema, type EmailConfigurationType } from "./email-configuration-type.js";
import { issuerConfigurationTypeSchema, type IssuerConfigurationType } from "./issuer-configuration-type.js";
import { keyConfigurationTypeSchema, type KeyConfigurationType } from "./key-configuration-type.js";
import { lambdaConfigTypeSchema, type LambdaConfigType } from "./lambda-config-type.js";
import {
  mfaConfigurationUserPoolTypeSchema,
  type MfaConfigurationUserPoolType,
} from "./mfa-configuration-user-pool-type.js";
import { schemaAttributeTypeSchema, type SchemaAttributeType } from "./schema-attribute-type.js";
import { smsConfigurationTypeSchema, type SmsConfigurationType } from "./sms-configuration-type.js";
import { statusUserPoolTypeSchema, type StatusUserPoolType } from "./status-user-pool-type.js";
import {
  userAttributeUpdateSettingsTypeSchema,
  type UserAttributeUpdateSettingsType,
} from "./user-attribute-update-settings-type.js";
import { userPoolAddOnsTypeSchema, type UserPoolAddOnsType } from "./user-pool-add-ons-type.js";
import { userPoolPolicyTypeSchema, type UserPoolPolicyType } from "./user-pool-policy-type.js";
import { userPoolTierSchema, type UserPoolTier } from "./user-pool-tier.js";
import { usernameAttributeSchema, type UsernameAttribute } from "./username-attribute.js";
import {
  usernameConfigurationTypeSchema,
  type UsernameConfigurationType,
} from "./username-configuration-type.js";
import {
  verificationMessageTemplateTypeSchema,
  type VerificationMessageTemplateType,
} from "./verification-message-template-type.js";

export type UserPoolType = {
  /** The ID of the user pool. */
  id?: string;
  /** The name of the user pool. */
  name?: string;
  policies?: UserPoolPolicyType;
  /**
   * When active, DeletionProtection prevents accidental deletion of your user pool. Before you can
   * delete a user pool that you have protected against deletion, you must deactivate this feature.
   * When you try to delete a protected user pool in a DeleteUserPool API request, Amazon Cognito
   * returns an InvalidParameterException error. To delete a protected user pool, send a new
   * DeleteUserPool request after you deactivate deletion protection in an UpdateUserPool API
   * request.
   */
  deletionProtection?: DeletionProtection;
  lambdaConfig?: LambdaConfigType;
  /** This parameter is no longer used. */
  status?: StatusUserPoolType;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  lastModifiedDate?: Date;
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate?: Date;
  /**
   * A list of the user attributes and their properties in your user pool. The attribute schema
   * contains standard attributes, custom attributes with a custom: prefix, and developer attributes
   * with a dev: prefix. For more information, see User pool attributes. Developer-only attributes
   * are a legacy feature of user pools, and are read-only to all app clients. You can create and
   * update developer-only attributes only with IAM-authenticated API operations. Use app client
   * read/write permissions instead.
   */
  schemaAttributes?: SchemaAttributeType[];
  /** The attributes that are auto-verified in a user pool. */
  autoVerifiedAttributes?: AutoVerifiedAttribute[];
  /**
   * Attributes supported as an alias for this user pool. An alias is an attribute that users can
   * enter as an alternative username. Possible values: phone_number, email, or preferred_username.
   */
  aliasAttributes?: AliasAttribute[];
  /**
   * Specifies whether a user can use an email address or phone number as a username when they sign
   * up.
   */
  usernameAttributes?: UsernameAttribute[];
  /** This parameter is no longer used. */
  smsVerificationMessage?: string;
  /** This parameter is no longer used. */
  emailVerificationMessage?: string;
  /** This parameter is no longer used. */
  emailVerificationSubject?: string;
  verificationMessageTemplate?: VerificationMessageTemplateType;
  /** The contents of the SMS authentication message. */
  smsAuthenticationMessage?: string;
  userAttributeUpdateSettings?: UserAttributeUpdateSettingsType;
  /**
   * Can be one of the following values: OFF - MFA tokens aren't required and can't be specified
   * during user registration. ON - MFA tokens are required for all user registrations. You can only
   * specify required when you're initially creating a user pool. OPTIONAL - Users have the option
   * when registering to create an MFA token.
   */
  mfaConfiguration?: MfaConfigurationUserPoolType;
  deviceConfiguration?: DeviceConfigurationType;
  /** A number estimating the size of the user pool. */
  estimatedNumberOfUsers?: number;
  emailConfiguration?: EmailConfigurationType;
  smsConfiguration?: SmsConfigurationType;
  /**
   * The tags that are assigned to the user pool. A tag is a label that you can apply to user pools
   * to categorize and manage them in different ways, such as by purpose, owner, environment, or
   * other criteria.
   */
  userPoolTags?: Record<string, string>;
  /**
   * The reason why the SMS configuration can't send the messages to your users. This message might
   * include comma-separated values to describe why your SMS configuration can't send messages to
   * user pool end users. InvalidSmsRoleAccessPolicyException The Identity and Access Management
   * role that Amazon Cognito uses to send SMS messages isn't properly configured. For more
   * information, see SmsConfigurationType. SNSSandbox The Amazon Web Services account is in the SNS
   * SMS Sandbox and messages will only reach verified end users. This parameter won’t get populated
   * with SNSSandbox if the user creating the
   */
  smsConfigurationFailure?: string;
  /**
   * Deprecated. Review error codes from API requests with EventSource:cognito-idp.amazonaws.com in
   * CloudTrail for information about problems with user pool email configuration.
   */
  emailConfigurationFailure?: string;
  /** The domain prefix, if the user pool has a domain associated with it. */
  domain?: string;
  /**
   * A custom domain name that you provide to Amazon Cognito. This parameter applies only if you use
   * a custom domain to host the sign-up and sign-in pages for your application. An example of a
   * custom domain name might be auth.example.com. For more information about adding a custom domain
   * to your user pool, see Using Your Own Domain for the Hosted UI.
   */
  customDomain?: string;
  adminCreateUserConfig?: AdminCreateUserConfigType;
  userPoolAddOns?: UserPoolAddOnsType;
  usernameConfiguration?: UsernameConfigurationType;
  /** The Amazon Resource Name (ARN) of the user pool. */
  arn?: string;
  accountRecoverySetting?: AccountRecoverySettingType;
  /**
   * The user pool feature plan, or tier. This parameter determines the eligibility of the user pool
   * for features like managed login, access-token customization, and threat protection. Defaults to
   * ESSENTIALS.
   */
  userPoolTier?: UserPoolTier;
  keyConfiguration?: KeyConfigurationType;
  issuerConfiguration?: IssuerConfigurationType;
  /**
   * The names of the authentication context class reference (ACR) levels for the user pool. Amazon
   * Cognito always returns the effective configuration, with default names merged in for any level
   * that you haven't customized. Configuring custom ACR level names requires the Essentials or Plus
   * feature plan. To activate this setting, your user pool must be in the Essentials tier or
   * higher.
   */
  acrConfiguration?: Record<string, AcrLevelConfigType>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPoolTypeSchema: Schema<UserPoolType> = s.object<UserPoolType>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    policies: s.optional(s.lazy(() => userPoolPolicyTypeSchema)),
    deletionProtection: s.optional(s.lazy(() => deletionProtectionSchema)),
    lambdaConfig: s.optional(s.lazy(() => lambdaConfigTypeSchema)),
    status: s.optional(s.lazy(() => statusUserPoolTypeSchema)),
    lastModifiedDate: s.optional(s.dateTime()),
    creationDate: s.optional(s.dateTime()),
    schemaAttributes: s.optional(s.array(s.lazy(() => schemaAttributeTypeSchema))),
    autoVerifiedAttributes: s.optional(s.array(s.lazy(() => autoVerifiedAttributeSchema))),
    aliasAttributes: s.optional(s.array(s.lazy(() => aliasAttributeSchema))),
    usernameAttributes: s.optional(s.array(s.lazy(() => usernameAttributeSchema))),
    smsVerificationMessage: s.optional(s.string()),
    emailVerificationMessage: s.optional(s.string()),
    emailVerificationSubject: s.optional(s.string()),
    verificationMessageTemplate: s.optional(s.lazy(() => verificationMessageTemplateTypeSchema)),
    smsAuthenticationMessage: s.optional(s.string()),
    userAttributeUpdateSettings: s.optional(s.lazy(() => userAttributeUpdateSettingsTypeSchema)),
    mfaConfiguration: s.optional(s.lazy(() => mfaConfigurationUserPoolTypeSchema)),
    deviceConfiguration: s.optional(s.lazy(() => deviceConfigurationTypeSchema)),
    estimatedNumberOfUsers: s.optional(s.int()),
    emailConfiguration: s.optional(s.lazy(() => emailConfigurationTypeSchema)),
    smsConfiguration: s.optional(s.lazy(() => smsConfigurationTypeSchema)),
    userPoolTags: s.optional(s.record(s.string(), s.string())),
    smsConfigurationFailure: s.optional(s.string()),
    emailConfigurationFailure: s.optional(s.string()),
    domain: s.optional(s.string()),
    customDomain: s.optional(s.string()),
    adminCreateUserConfig: s.optional(s.lazy(() => adminCreateUserConfigTypeSchema)),
    userPoolAddOns: s.optional(s.lazy(() => userPoolAddOnsTypeSchema)),
    usernameConfiguration: s.optional(s.lazy(() => usernameConfigurationTypeSchema)),
    arn: s.optional(s.string()),
    accountRecoverySetting: s.optional(s.lazy(() => accountRecoverySettingTypeSchema)),
    userPoolTier: s.optional(s.lazy(() => userPoolTierSchema)),
    keyConfiguration: s.optional(s.lazy(() => keyConfigurationTypeSchema)),
    issuerConfiguration: s.optional(s.lazy(() => issuerConfigurationTypeSchema)),
    acrConfiguration: s.optional(
      s.record(
        s.string(),
        s.lazy(() => acrLevelConfigTypeSchema),
      ),
    ),
    _keysMap: {
      id: "Id",
      name: "Name",
      policies: "Policies",
      deletionProtection: "DeletionProtection",
      lambdaConfig: "LambdaConfig",
      status: "Status",
      lastModifiedDate: "LastModifiedDate",
      creationDate: "CreationDate",
      schemaAttributes: "SchemaAttributes",
      autoVerifiedAttributes: "AutoVerifiedAttributes",
      aliasAttributes: "AliasAttributes",
      usernameAttributes: "UsernameAttributes",
      smsVerificationMessage: "SmsVerificationMessage",
      emailVerificationMessage: "EmailVerificationMessage",
      emailVerificationSubject: "EmailVerificationSubject",
      verificationMessageTemplate: "VerificationMessageTemplate",
      smsAuthenticationMessage: "SmsAuthenticationMessage",
      userAttributeUpdateSettings: "UserAttributeUpdateSettings",
      mfaConfiguration: "MfaConfiguration",
      deviceConfiguration: "DeviceConfiguration",
      estimatedNumberOfUsers: "EstimatedNumberOfUsers",
      emailConfiguration: "EmailConfiguration",
      smsConfiguration: "SmsConfiguration",
      userPoolTags: "UserPoolTags",
      smsConfigurationFailure: "SmsConfigurationFailure",
      emailConfigurationFailure: "EmailConfigurationFailure",
      domain: "Domain",
      customDomain: "CustomDomain",
      adminCreateUserConfig: "AdminCreateUserConfig",
      userPoolAddOns: "UserPoolAddOns",
      usernameConfiguration: "UsernameConfiguration",
      arn: "Arn",
      accountRecoverySetting: "AccountRecoverySetting",
      userPoolTier: "UserPoolTier",
      keyConfiguration: "KeyConfiguration",
      issuerConfiguration: "IssuerConfiguration",
      acrConfiguration: "AcrConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
