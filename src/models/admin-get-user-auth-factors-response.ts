import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configuredUserAuthFactorSchema,
  type ConfiguredUserAuthFactor,
} from "./configured-user-auth-factor.js";

export type AdminGetUserAuthFactorsResponse = {
  /** The name of the user who is eligible for the authentication factors in the response. */
  username: string;
  /**
   * The challenge method that Amazon Cognito returns to the user in response to sign-in requests.
   * Users can prefer SMS message, email message, or TOTP MFA.
   */
  preferredMfaSetting?: string;
  /**
   * The MFA options that are activated for the user. The possible values in this list are SMS_MFA,
   * EMAIL_OTP, and SOFTWARE_TOKEN_MFA.
   */
  userMfaSettingList?: string[];
  /**
   * The authentication types that are available to the user with USER_AUTH sign-in, for example
   * ["PASSWORD", "WEB_AUTHN"]. PASSWORD can only be used as a first authentication factor.
   * SOFTWARE_TOKEN can only be used as an MFA factor. EMAIL_OTP, SMS_OTP, and WEB_AUTHN can be used
   * as either a first authentication factor or an MFA factor. WEB_AUTHN is available as an MFA
   * factor only when passkey MFA is enabled at the user pool level.
   */
  configuredUserAuthFactors?: ConfiguredUserAuthFactor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminGetUserAuthFactorsResponseSchema: Schema<AdminGetUserAuthFactorsResponse> =
  s.object<AdminGetUserAuthFactorsResponse>(
    {
      username: s.string(),
      preferredMfaSetting: s.optional(s.string()),
      userMfaSettingList: s.optional(s.array(s.string())),
      configuredUserAuthFactors: s.optional(s.array(s.lazy(() => configuredUserAuthFactorSchema))),
      _keysMap: {
        username: "Username",
        preferredMfaSetting: "PreferredMfaSetting",
        userMfaSettingList: "UserMFASettingList",
        configuredUserAuthFactors: "ConfiguredUserAuthFactors",
      },
    },
    { additionalProperties: s.json() },
  );
