import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailMfaConfigTypeSchema, type EmailMfaConfigType } from "./email-mfa-config-type.js";
import {
  mfaConfigurationGetUserPoolMfaConfigResponseSchema,
  type MfaConfigurationGetUserPoolMfaConfigResponse,
} from "./mfa-configuration-get-user-pool-mfa-config-response.js";
import { smsMfaConfigTypeSchema, type SmsMfaConfigType } from "./sms-mfa-config-type.js";
import {
  softwareTokenMfaConfigTypeSchema,
  type SoftwareTokenMfaConfigType,
} from "./software-token-mfa-config-type.js";
import {
  webAuthnConfigurationTypeSchema,
  type WebAuthnConfigurationType,
} from "./web-authn-configuration-type.js";

export type GetUserPoolMfaConfigResponse = {
  smsMfaConfiguration?: SmsMfaConfigType;
  softwareTokenMfaConfiguration?: SoftwareTokenMfaConfigType;
  emailMfaConfiguration?: EmailMfaConfigType;
  /**
   * Displays the state of multi-factor authentication (MFA) as on, off, or optional. When ON, all
   * users must set up MFA before they can sign in. When OPTIONAL, your application must make a
   * client-side determination of whether a user wants to register an MFA device. For user pools
   * with adaptive authentication with threat protection, choose OPTIONAL. When MfaConfiguration is
   * OPTIONAL, managed login doesn't automatically prompt users to set up MFA. Amazon Cognito
   * generates MFA prompts in API responses and in managed login for users who have chosen and
   * configured a preferred MFA factor.
   */
  mfaConfiguration?: MfaConfigurationGetUserPoolMfaConfigResponse;
  webAuthnConfiguration?: WebAuthnConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserPoolMfaConfigResponseSchema: Schema<GetUserPoolMfaConfigResponse> =
  s.object<GetUserPoolMfaConfigResponse>(
    {
      smsMfaConfiguration: s.optional(s.lazy(() => smsMfaConfigTypeSchema)),
      softwareTokenMfaConfiguration: s.optional(s.lazy(() => softwareTokenMfaConfigTypeSchema)),
      emailMfaConfiguration: s.optional(s.lazy(() => emailMfaConfigTypeSchema)),
      mfaConfiguration: s.optional(s.lazy(() => mfaConfigurationGetUserPoolMfaConfigResponseSchema)),
      webAuthnConfiguration: s.optional(s.lazy(() => webAuthnConfigurationTypeSchema)),
      _keysMap: {
        smsMfaConfiguration: "SmsMfaConfiguration",
        softwareTokenMfaConfiguration: "SoftwareTokenMfaConfiguration",
        emailMfaConfiguration: "EmailMfaConfiguration",
        mfaConfiguration: "MfaConfiguration",
        webAuthnConfiguration: "WebAuthnConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
