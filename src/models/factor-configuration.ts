import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets whether passkeys can be used as multi-factor authentication (MFA). When set to
 * MULTI_FACTOR_WITH_USER_VERIFICATION, passkey authentication with user verification satisfies MFA
 * requirements. When set to SINGLE_FACTOR or not set, passkeys are a single authentication factor.
 * To activate this setting, your user pool must be in the Essentials tier or higher.
 */
export const FactorConfiguration = {
  SingleFactor: "SINGLE_FACTOR",
  MultiFactorWithUserVerification: "MULTI_FACTOR_WITH_USER_VERIFICATION",
} as const;
export type FactorConfiguration =
  | (typeof FactorConfiguration)[keyof typeof FactorConfiguration]
  | (string & {});

export const factorConfigurationSchema: EnumSchema<FactorConfiguration> =
  s.enumOf<FactorConfiguration>(FactorConfiguration);
