import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SoftwareTokenMfaSettingsType = {
  /**
   * Specifies whether software token MFA is activated. If an MFA type is activated for a user, the
   * user will be prompted for MFA during all sign-in attempts, unless device tracking is turned on
   * and the device has been trusted.
   */
  enabled?: boolean;
  /** Specifies whether software token MFA is the preferred MFA method. */
  preferredMfa?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const softwareTokenMfaSettingsTypeSchema: Schema<SoftwareTokenMfaSettingsType> =
  s.object<SoftwareTokenMfaSettingsType>(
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
