import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeTypeSchema, type AttributeType } from "./attribute-type.js";
import { mfaOptionTypeSchema, type MfaOptionType } from "./mfa-option-type.js";

export type GetUserResponse = {
  /** The name of the user that you requested. */
  username: string;
  /**
   * An array of name-value pairs representing user attributes. Custom attributes are prepended with
   * the custom: prefix.
   */
  userAttributes: AttributeType[];
  /**
   * This response parameter is no longer supported. It provides information only about SMS MFA
   * configurations. It doesn't provide information about time-based one-time password (TOTP)
   * software token MFA configurations. To look up information about either type of MFA
   * configuration, use UserMFASettingList instead.
   */
  mfaOptions?: MfaOptionType[];
  /** The user's preferred MFA. Users can prefer SMS message, email message, or TOTP MFA. */
  preferredMfaSetting?: string;
  /**
   * The MFA options that are activated for the user. The possible values in this list are SMS_MFA,
   * EMAIL_OTP, and SOFTWARE_TOKEN_MFA.
   */
  userMfaSettingList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUserResponseSchema: Schema<GetUserResponse> = s.object<GetUserResponse>(
  {
    username: s.string(),
    userAttributes: s.array(s.lazy(() => attributeTypeSchema)),
    mfaOptions: s.optional(s.array(s.lazy(() => mfaOptionTypeSchema))),
    preferredMfaSetting: s.optional(s.string()),
    userMfaSettingList: s.optional(s.array(s.string())),
    _keysMap: {
      username: "Username",
      userAttributes: "UserAttributes",
      mfaOptions: "MFAOptions",
      preferredMfaSetting: "PreferredMfaSetting",
      userMfaSettingList: "UserMFASettingList",
    },
  },
  { additionalProperties: s.json() },
);
