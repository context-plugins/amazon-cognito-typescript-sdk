import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedFirstAuthFactorSchema, type AllowedFirstAuthFactor } from "./allowed-first-auth-factor.js";

export type SignInPolicyType = {
  /**
   * The sign-in methods that a user pool supports as the first factor. You can permit users to
   * start authentication with a standard username and password, or with other one-time password and
   * hardware factors. SOFTWARE_TOKEN is not currently supported as a first auth factor. Do not
   * include this value in AllowedFirstAuthFactors.
   */
  allowedFirstAuthFactors?: AllowedFirstAuthFactor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signInPolicyTypeSchema: Schema<SignInPolicyType> = s.object<SignInPolicyType>(
  {
    allowedFirstAuthFactors: s.optional(s.array(s.lazy(() => allowedFirstAuthFactorSchema))),
    _keysMap: {
      allowedFirstAuthFactors: "AllowedFirstAuthFactors",
    },
  },
  { additionalProperties: s.json() },
);
