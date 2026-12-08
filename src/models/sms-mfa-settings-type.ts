import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SmsMfaSettingsType = {
  /**
   * Specifies whether SMS message MFA is activated. If an MFA type is activated for a user, the
   * user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on
   * and the device has been trusted.
   */
  enabled?: boolean;
  /**
   * Specifies whether SMS is the preferred MFA method. If true, your user pool prompts the
   * specified user for a code delivered by SMS message after username-password sign-in succeeds.
   */
  preferredMfa?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsMfaSettingsTypeSchema: Schema<SmsMfaSettingsType> = s.object<SmsMfaSettingsType>(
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
