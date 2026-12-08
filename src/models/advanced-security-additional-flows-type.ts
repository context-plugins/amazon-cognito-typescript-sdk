import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customAuthModeSchema, type CustomAuthMode } from "./custom-auth-mode.js";

export type AdvancedSecurityAdditionalFlowsType = {
  /**
   * The operating mode of threat protection in custom authentication with Custom authentication
   * challenge Lambda triggers.
   */
  customAuthMode?: CustomAuthMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedSecurityAdditionalFlowsTypeSchema: Schema<AdvancedSecurityAdditionalFlowsType> =
  s.object<AdvancedSecurityAdditionalFlowsType>(
    {
      customAuthMode: s.optional(s.lazy(() => customAuthModeSchema)),
      _keysMap: {
        customAuthMode: "CustomAuthMode",
      },
    },
    { additionalProperties: s.json() },
  );
