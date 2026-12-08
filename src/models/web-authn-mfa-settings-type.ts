import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebAuthnMfaSettingsType = {
  /**
   * Specifies whether passkey MFA is activated for a user. When activated, the user's passkey
   * authentication requires user verification, and passkey sign-in is available when MFA is
   * required. The user must also have at least one other MFA method such as SMS, TOTP, or email
   * activated to prevent account lockout.
   */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webAuthnMfaSettingsTypeSchema: Schema<WebAuthnMfaSettingsType> =
  s.object<WebAuthnMfaSettingsType>(
    {
      enabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );
