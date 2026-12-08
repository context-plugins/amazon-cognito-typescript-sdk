import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailMfaSettingsType = {
  /**
   * Specifies whether email message MFA is active for a user. When the value of this parameter is
   * Enabled, the user will be prompted for MFA during all sign-in attempts, unless device tracking
   * is turned on and the device has been trusted.
   */
  enabled?: boolean;
  /** Specifies whether email message MFA is the user's preferred method. */
  preferredMfa?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailMfaSettingsTypeSchema: Schema<EmailMfaSettingsType> = s.object<EmailMfaSettingsType>(
  {
    enabled: s.optional(s.boolean()),
    preferredMfa: s.optional(s.boolean()),
    _keysMap: {
      enabled: "Enabled",
      preferredMfa: "PreferredMfa",
    },
  },
  { additionalProperties: s.json() },
);
