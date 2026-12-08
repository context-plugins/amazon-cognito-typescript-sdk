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
import { autoVerifiedAttributeSchema, type AutoVerifiedAttribute } from "./auto-verified-attribute.js";
import { deletionProtectionSchema, type DeletionProtection } from "./deletion-protection.js";
import { deviceConfigurationTypeSchema, type DeviceConfigurationType } from "./device-configuration-type.js";
import { emailConfigurationTypeSchema, type EmailConfigurationType } from "./email-configuration-type.js";
import { issuerConfigurationTypeSchema, type IssuerConfigurationType } from "./issuer-configuration-type.js";
import { keyConfigurationTypeSchema, type KeyConfigurationType } from "./key-configuration-type.js";
import { lambdaConfigTypeSchema, type LambdaConfigType } from "./lambda-config-type.js";
import {
  mfaConfigurationVariantRffhbrSchema,
  type MfaConfigurationVariantRffhbr,
} from "./mfa-configuration-variant-rffhbr.js";
import { smsConfigurationTypeSchema, type SmsConfigurationType } from "./sms-configuration-type.js";
import {
  userAttributeUpdateSettingsTypeSchema,
  type UserAttributeUpdateSettingsType,
} from "./user-attribute-update-settings-type.js";
import { userPoolAddOnsTypeSchema, type UserPoolAddOnsType } from "./user-pool-add-ons-type.js";
import { userPoolPolicyTypeSchema, type UserPoolPolicyType } from "./user-pool-policy-type.js";
import { userPoolTierSchema, type UserPoolTier } from "./user-pool-tier.js";
import {
  verificationMessageTemplateTypeSchema,
  type VerificationMessageTemplateType,
} from "./verification-message-template-type.js";

export type UpdateUserPoolRequest = {
  /** The ID of the user pool you want to update. */
  userPoolId: string;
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
   * The attributes that you want your user pool to automatically verify. Possible values: email,
   * phone_number. For more information see Verifying contact information at sign-up.
   */
  autoVerifiedAttributes?: AutoVerifiedAttribute[];
  /** This parameter is no longer used. */
  smsVerificationMessage?: string;
  /** This parameter is no longer used. */
  emailVerificationMessage?: string;
  /** This parameter is no longer used. */
  emailVerificationSubject?: string;
  verificationMessageTemplate?: VerificationMessageTemplateType;
  /** The contents of the SMS message that your user pool sends to users in SMS authentication. */
  smsAuthenticationMessage?: string;
  userAttributeUpdateSettings?: UserAttributeUpdateSettingsType;
  /**
   * Sets multi-factor authentication (MFA) to be on, off, or optional. When ON, all users must set
   * up MFA before they can sign in. When OPTIONAL, your application must make a client-side
   * determination of whether a user wants to register an MFA device. For user pools with adaptive
   * authentication with threat protection, choose OPTIONAL. When MfaConfiguration is OPTIONAL,
   * managed login doesn't automatically prompt users to set up MFA. Amazon Cognito generates MFA
   * prompts in API responses and in managed login for users who have chosen and configured a
   * preferred MFA factor.
   */
  mfaConfiguration?: MfaConfigurationVariantRffhbr;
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
  userPoolAddOns?: UserPoolAddOnsType;
  accountRecoverySetting?: AccountRecoverySettingType;
  /** The updated name of your user pool. */
  poolName?: string;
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
   * This configuration has the same behavior as it does when you create a user pool: you customize
   * only the URI name that Amazon Cognito reports for each of the four fixed ACR levels, and any
   * level that you don't specify keeps its default name. Each name must be unique across all four
   * levels, including default names. Configuring custom ACR level names requires the Essentials or
   * Plus feature plan. To activate this setting, your user pool must be in the Essentials tier or
   * higher.
   */
  acrConfiguration?: Record<string, AcrLevelConfigType>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateUserPoolRequestSchema: Schema<UpdateUserPoolRequest> = s.object<UpdateUserPoolRequest>(
  {
    userPoolId: s.string(),
    policies: s.optional(s.lazy(() => userPoolPolicyTypeSchema)),
    deletionProtection: s.optional(s.lazy(() => deletionProtectionSchema)),
    lambdaConfig: s.optional(s.lazy(() => lambdaConfigTypeSchema)),
    autoVerifiedAttributes: s.optional(s.array(s.lazy(() => autoVerifiedAttributeSchema))),
    smsVerificationMessage: s.optional(s.string()),
    emailVerificationMessage: s.optional(s.string()),
    emailVerificationSubject: s.optional(s.string()),
    verificationMessageTemplate: s.optional(s.lazy(() => verificationMessageTemplateTypeSchema)),
    smsAuthenticationMessage: s.optional(s.string()),
    userAttributeUpdateSettings: s.optional(s.lazy(() => userAttributeUpdateSettingsTypeSchema)),
    mfaConfiguration: s.optional(s.lazy(() => mfaConfigurationVariantRffhbrSchema)),
    deviceConfiguration: s.optional(s.lazy(() => deviceConfigurationTypeSchema)),
    emailConfiguration: s.optional(s.lazy(() => emailConfigurationTypeSchema)),
    smsConfiguration: s.optional(s.lazy(() => smsConfigurationTypeSchema)),
    userPoolTags: s.optional(s.record(s.string(), s.string())),
    adminCreateUserConfig: s.optional(s.lazy(() => adminCreateUserConfigTypeSchema)),
    userPoolAddOns: s.optional(s.lazy(() => userPoolAddOnsTypeSchema)),
    accountRecoverySetting: s.optional(s.lazy(() => accountRecoverySettingTypeSchema)),
    poolName: s.optional(s.string()),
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
      userPoolId: "UserPoolId",
      policies: "Policies",
      deletionProtection: "DeletionProtection",
      lambdaConfig: "LambdaConfig",
      autoVerifiedAttributes: "AutoVerifiedAttributes",
      smsVerificationMessage: "SmsVerificationMessage",
      emailVerificationMessage: "EmailVerificationMessage",
      emailVerificationSubject: "EmailVerificationSubject",
      verificationMessageTemplate: "VerificationMessageTemplate",
      smsAuthenticationMessage: "SmsAuthenticationMessage",
      userAttributeUpdateSettings: "UserAttributeUpdateSettings",
      mfaConfiguration: "MfaConfiguration",
      deviceConfiguration: "DeviceConfiguration",
      emailConfiguration: "EmailConfiguration",
      smsConfiguration: "SmsConfiguration",
      userPoolTags: "UserPoolTags",
      adminCreateUserConfig: "AdminCreateUserConfig",
      userPoolAddOns: "UserPoolAddOns",
      accountRecoverySetting: "AccountRecoverySetting",
      poolName: "PoolName",
      userPoolTier: "UserPoolTier",
      keyConfiguration: "KeyConfiguration",
      issuerConfiguration: "IssuerConfiguration",
      acrConfiguration: "AcrConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
