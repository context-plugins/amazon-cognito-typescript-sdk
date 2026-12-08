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

export type AdminSetUserMfaPreferenceRequest = {
  smsMfaSettings?: SmsMfaSettingsType;
  softwareTokenMfaSettings?: SoftwareTokenMfaSettingsType;
  emailMfaSettings?: EmailMfaSettingsType;
  webAuthnMfaSettings?: WebAuthnMfaSettingsType;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /** The ID of the user pool where you want to set a user's MFA preferences. */
  userPoolId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminSetUserMfaPreferenceRequestSchema: Schema<AdminSetUserMfaPreferenceRequest> =
  s.object<AdminSetUserMfaPreferenceRequest>(
    {
      smsMfaSettings: s.optional(s.lazy(() => smsMfaSettingsTypeSchema)),
      softwareTokenMfaSettings: s.optional(s.lazy(() => softwareTokenMfaSettingsTypeSchema)),
      emailMfaSettings: s.optional(s.lazy(() => emailMfaSettingsTypeSchema)),
      webAuthnMfaSettings: s.optional(s.lazy(() => webAuthnMfaSettingsTypeSchema)),
      username: s.string(),
      userPoolId: s.string(),
      _keysMap: {
        smsMfaSettings: "SMSMfaSettings",
        softwareTokenMfaSettings: "SoftwareTokenMfaSettings",
        emailMfaSettings: "EmailMfaSettings",
        webAuthnMfaSettings: "WebAuthnMfaSettings",
        username: "Username",
        userPoolId: "UserPoolId",
      },
    },
    { additionalProperties: s.json() },
  );
