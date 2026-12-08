import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailMfaSettingsTypeSchema, type EmailMfaSettingsType } from "./email-mfa-settings-type.js";
import { smsMfaSettingsTypeSchema, type SmsMfaSettingsType } from "./sms-mfa-settings-type.js";
import {
  softwareTokenMfaSettingsTypeSchema,
  type SoftwareTokenMfaSettingsType,
} from "./software-token-mfa-settings-type.js";
import {
  webAuthnMfaSettingsTypeSchema,
  type WebAuthnMfaSettingsType,
} from "./web-authn-mfa-settings-type.js";

export type SetUserMfaPreferenceRequest = {
  smsMfaSettings?: SmsMfaSettingsType;
  softwareTokenMfaSettings?: SoftwareTokenMfaSettingsType;
  emailMfaSettings?: EmailMfaSettingsType;
  webAuthnMfaSettings?: WebAuthnMfaSettingsType;
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUserMfaPreferenceRequestSchema: Schema<SetUserMfaPreferenceRequest> =
  s.object<SetUserMfaPreferenceRequest>(
    {
      smsMfaSettings: s.optional(s.lazy(() => smsMfaSettingsTypeSchema)),
      softwareTokenMfaSettings: s.optional(s.lazy(() => softwareTokenMfaSettingsTypeSchema)),
      emailMfaSettings: s.optional(s.lazy(() => emailMfaSettingsTypeSchema)),
      webAuthnMfaSettings: s.optional(s.lazy(() => webAuthnMfaSettingsTypeSchema)),
      accessToken: s.string(),
      _keysMap: {
        smsMfaSettings: "SMSMfaSettings",
        softwareTokenMfaSettings: "SoftwareTokenMfaSettings",
        emailMfaSettings: "EmailMfaSettings",
        webAuthnMfaSettings: "WebAuthnMfaSettings",
        accessToken: "AccessToken",
      },
    },
    { additionalProperties: s.json() },
  );
