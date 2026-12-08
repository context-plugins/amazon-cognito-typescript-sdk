import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SoftwareTokenMfaConfigType = {
  /** The activation state of TOTP MFA. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const softwareTokenMfaConfigTypeSchema: Schema<SoftwareTokenMfaConfigType> =
  s.object<SoftwareTokenMfaConfigType>(
    {
      enabled: s.optional(s.boolean()),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );
