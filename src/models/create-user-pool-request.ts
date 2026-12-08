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
import { mfaConfigurationSchema, type MfaConfiguration } from "./mfa-configuration.js";
import { schemaAttributeTypeSchema, type SchemaAttributeType } from "./schema-attribute-type.js";
import { smsConfigurationTypeSchema, type SmsConfigurationType } from "./sms-configuration-type.js";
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

export type CreateUserPoolRequest = {
  /** A friendly name for your user pool. */
  poolName: string;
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
  /**
   * The attributes that you want your user pool to automatically verify. For more information, see
   * Verifying contact information at sign-up.
   */
  autoVerifiedAttributes?: AutoVerifiedAttribute[];
  /**
   * Attributes supported as an alias for this user pool. For more information about alias
   * attributes, see Customizing sign-in attributes.
   */
  aliasAttributes?: AliasAttribute[];
  /**
   * Specifies whether a user can use an email address or phone number as a username when they sign
   * up. For more information, see Customizing sign-in attributes.
   */
  usernameAttributes?: UsernameAttribute[];
  /** This parameter is no longer used. */
  smsVerificationMessage?: string;
  /** This parameter is no longer used. */
  emailVerificationMessage?: string;
  /** This parameter is no longer used. */
  emailVerificationSubject?: string;
  verificationMessageTemplate?: VerificationMessageTemplateType;
  /**
   * The contents of the SMS message that your user pool sends to users in SMS OTP and MFA
   * authentication.
   */
  smsAuthenticationMessage?: string;
  /**
   * Sets multi-factor authentication (MFA) to be on, off, or optional. When ON, all users must set
   * up MFA before they can sign in. When OPTIONAL, your application must make a client-side
   * determination of whether a user wants to register an MFA device. For user pools with adaptive
   * authentication with threat protection, choose OPTIONAL. When MfaConfiguration is OPTIONAL,
   * managed login doesn't automatically prompt users to set up MFA. Amazon Cognito generates MFA
   * prompts in API responses and in managed login for users who have chosen and configured a
   * preferred MFA factor. The CreateUserPool operation
   */
  mfaConfiguration?: MfaConfiguration;
  userAttributeUpdateSettings?: UserAttributeUpdateSettingsType;
  deviceConfiguration?: DeviceConfigurationType;
  emailConfiguration?: EmailConfigurationType;
  smsConfiguration?: SmsConfigurationType;
  /**
   * The tag keys and values to assign to the user pool. A tag is a label that you can use to
   * categorize and manage user pools in different ways, such as by purpose, owner, environment, or
   * other criteria.
   */
  userPoolTags?: Record<string, string>;
  adminCreateUserConfig?: AdminCreateUserConfigType;
  /**
   * An array of attributes for the new user pool. You can add custom attributes and modify the
   * properties of default attributes. The specifications in this parameter set the required
   * attributes in your user pool. For more information, see Working with user attributes.
   */
  schema?: SchemaAttributeType[];
  userPoolAddOns?: UserPoolAddOnsType;
  usernameConfiguration?: UsernameConfigurationType;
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
   * The custom names for the authentication context class reference (ACR) levels in your user pool.
   * Amazon Cognito defines four fixed ACR levels that represent increasing authentication
   * assurance. The combination of authentication factors that satisfies each level is fixed and you
   * can't change it. With this configuration, you customize only the URI name that Amazon Cognito
   * reports for each level in the acr token claim. You can override a subset of the levels. By
   * default, the levels are named urn:cognito:loa:1 through urn:cognito:loa:4, and Amazon Cognito
   * applies the default name to any level that
   */
  acrConfiguration?: Record<string, AcrLevelConfigType>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserPoolRequestSchema: Schema<CreateUserPoolRequest> = s.object<CreateUserPoolRequest>(
  {
    poolName: s.string(),
    policies: s.optional(s.lazy(() => userPoolPolicyTypeSchema)),
    deletionProtection: s.optional(s.lazy(() => deletionProtectionSchema)),
    lambdaConfig: s.optional(s.lazy(() => lambdaConfigTypeSchema)),
    autoVerifiedAttributes: s.optional(s.array(s.lazy(() => autoVerifiedAttributeSchema))),
    aliasAttributes: s.optional(s.array(s.lazy(() => aliasAttributeSchema))),
    usernameAttributes: s.optional(s.array(s.lazy(() => usernameAttributeSchema))),
    smsVerificationMessage: s.optional(s.string()),
    emailVerificationMessage: s.optional(s.string()),
    emailVerificationSubject: s.optional(s.string()),
    verificationMessageTemplate: s.optional(s.lazy(() => verificationMessageTemplateTypeSchema)),
    smsAuthenticationMessage: s.optional(s.string()),
    mfaConfiguration: s.optional(s.lazy(() => mfaConfigurationSchema)),
    userAttributeUpdateSettings: s.optional(s.lazy(() => userAttributeUpdateSettingsTypeSchema)),
    deviceConfiguration: s.optional(s.lazy(() => deviceConfigurationTypeSchema)),
    emailConfiguration: s.optional(s.lazy(() => emailConfigurationTypeSchema)),
    smsConfiguration: s.optional(s.lazy(() => smsConfigurationTypeSchema)),
    userPoolTags: s.optional(s.record(s.string(), s.string())),
    adminCreateUserConfig: s.optional(s.lazy(() => adminCreateUserConfigTypeSchema)),
    schema: s.optional(s.array(s.lazy(() => schemaAttributeTypeSchema))),
    userPoolAddOns: s.optional(s.lazy(() => userPoolAddOnsTypeSchema)),
    usernameConfiguration: s.optional(s.lazy(() => usernameConfigurationTypeSchema)),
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
      poolName: "PoolName",
      policies: "Policies",
      deletionProtection: "DeletionProtection",
      lambdaConfig: "LambdaConfig",
      autoVerifiedAttributes: "AutoVerifiedAttributes",
      aliasAttributes: "AliasAttributes",
      usernameAttributes: "UsernameAttributes",
      smsVerificationMessage: "SmsVerificationMessage",
      emailVerificationMessage: "EmailVerificationMessage",
      emailVerificationSubject: "EmailVerificationSubject",
      verificationMessageTemplate: "VerificationMessageTemplate",
      smsAuthenticationMessage: "SmsAuthenticationMessage",
      mfaConfiguration: "MfaConfiguration",
      userAttributeUpdateSettings: "UserAttributeUpdateSettings",
      deviceConfiguration: "DeviceConfiguration",
      emailConfiguration: "EmailConfiguration",
      smsConfiguration: "SmsConfiguration",
      userPoolTags: "UserPoolTags",
      adminCreateUserConfig: "AdminCreateUserConfig",
      schema: "Schema",
      userPoolAddOns: "UserPoolAddOns",
      usernameConfiguration: "UsernameConfiguration",
      accountRecoverySetting: "AccountRecoverySetting",
      userPoolTier: "UserPoolTier",
      keyConfiguration: "KeyConfiguration",
      issuerConfiguration: "IssuerConfiguration",
      acrConfiguration: "AcrConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
