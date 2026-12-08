import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeTypeSchema, type AttributeType } from "./attribute-type.js";
import { mfaOptionTypeSchema, type MfaOptionType } from "./mfa-option-type.js";
import {
  userStatusAdminGetUserResponseSchema,
  type UserStatusAdminGetUserResponse,
} from "./user-status-admin-get-user-response.js";

export type AdminGetUserResponse = {
  /** The username of the user that you requested. */
  username: string;
  /**
   * An array of name-value pairs of user attributes and their values, for example "email":
   * "testuser@example.com".
   */
  userAttributes?: AttributeType[];
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  userCreateDate?: Date;
  /**
   * The date and time when the item was modified. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  userLastModifiedDate?: Date;
  /** Indicates whether the user is activated for sign-in. */
  enabled?: boolean;
  /**
   * The user's status. Can be one of the following: UNCONFIRMED - User has been created but not
   * confirmed. CONFIRMED - User has been confirmed. UNKNOWN - User status isn't known.
   * RESET_REQUIRED - User is confirmed, but the user must request a code and reset their password
   * before they can sign in. FORCE_CHANGE_PASSWORD - The user is confirmed and the user can sign in
   * using a temporary password, but on first sign-in, the user must change their password to a new
   * value before doing anything else. EXTERNAL_PROVIDER - The user signed in with a third-party
   * identity provider.
   */
  userStatus?: UserStatusAdminGetUserResponse;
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

export const adminGetUserResponseSchema: Schema<AdminGetUserResponse> = s.object<AdminGetUserResponse>(
  {
    username: s.string(),
    userAttributes: s.optional(s.array(s.lazy(() => attributeTypeSchema))),
    userCreateDate: s.optional(s.dateTime()),
    userLastModifiedDate: s.optional(s.dateTime()),
    enabled: s.optional(s.boolean()),
    userStatus: s.optional(s.lazy(() => userStatusAdminGetUserResponseSchema)),
    mfaOptions: s.optional(s.array(s.lazy(() => mfaOptionTypeSchema))),
    preferredMfaSetting: s.optional(s.string()),
    userMfaSettingList: s.optional(s.array(s.string())),
    _keysMap: {
      username: "Username",
      userAttributes: "UserAttributes",
      userCreateDate: "UserCreateDate",
      userLastModifiedDate: "UserLastModifiedDate",
      enabled: "Enabled",
      userStatus: "UserStatus",
      mfaOptions: "MFAOptions",
      preferredMfaSetting: "PreferredMfaSetting",
      userMfaSettingList: "UserMFASettingList",
    },
  },
  { additionalProperties: s.json() },
);
