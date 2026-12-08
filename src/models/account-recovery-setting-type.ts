import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recoveryOptionTypeSchema, type RecoveryOptionType } from "./recovery-option-type.js";

export type AccountRecoverySettingType = {
  /**
   * The list of options and priorities for user message delivery in forgot-password operations.
   * Sets or displays user pool preferences for email or SMS message priority, whether users should
   * fall back to a second delivery method, and whether passwords should only be reset by
   * administrators.
   */
  recoveryMechanisms?: RecoveryOptionType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountRecoverySettingTypeSchema: Schema<AccountRecoverySettingType> =
  s.object<AccountRecoverySettingType>(
    {
      recoveryMechanisms: s.optional(s.array(s.lazy(() => recoveryOptionTypeSchema))),
      _keysMap: {
        recoveryMechanisms: "RecoveryMechanisms",
      },
    },
    { additionalProperties: s.json() },
  );
