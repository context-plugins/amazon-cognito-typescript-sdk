import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { factorConfigurationSchema, type FactorConfiguration } from "./factor-configuration.js";
import { userVerificationSchema, type UserVerification } from "./user-verification.js";

export type WebAuthnConfigurationType = {
  /**
   * Sets or displays the authentication domain, typically your user pool domain, that passkey
   * providers must use as a relying party (RP) in their configuration. Under the following
   * conditions, the passkey relying party ID must be the fully-qualified domain name of your custom
   * domain: The user pool is configured for passkey authentication. The user pool has a custom
   * domain, whether or not it also has a prefix domain. Your application performs authentication
   * with managed login or the classic hosted UI.
   */
  relyingPartyId?: string;
  /**
   * When required, users can only register and sign in users with passkeys that are capable of user
   * verification. When preferred, your user pool doesn't require the use of authenticators with
   * user verification but encourages it.
   */
  userVerification?: UserVerification;
  /**
   * Sets whether passkeys can be used as multi-factor authentication (MFA). When set to
   * MULTI_FACTOR_WITH_USER_VERIFICATION, passkey authentication with user verification satisfies
   * MFA requirements. When set to SINGLE_FACTOR or not set, passkeys are a single authentication
   * factor. To activate this setting, your user pool must be in the Essentials tier or higher.
   */
  factorConfiguration?: FactorConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webAuthnConfigurationTypeSchema: Schema<WebAuthnConfigurationType> =
  s.object<WebAuthnConfigurationType>(
    {
      relyingPartyId: s.optional(s.string()),
      userVerification: s.optional(s.lazy(() => userVerificationSchema)),
      factorConfiguration: s.optional(s.lazy(() => factorConfigurationSchema)),
      _keysMap: {
        relyingPartyId: "RelyingPartyId",
        userVerification: "UserVerification",
        factorConfiguration: "FactorConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
