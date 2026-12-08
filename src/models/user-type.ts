import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeTypeSchema, type AttributeType } from "./attribute-type.js";
import { mfaOptionTypeSchema, type MfaOptionType } from "./mfa-option-type.js";
import { userStatusSchema, type UserStatus } from "./user-status.js";

export type UserType = {
  /** The user's username. */
  username?: string;
  /** Names and values of a user's attributes, for example email. */
  attributes?: AttributeType[];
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
  /** Indicates whether the user's account is enabled or disabled. */
  enabled?: boolean;
  /**
   * The user status. This can be one of the following: UNCONFIRMED: User has been created but not
   * confirmed. CONFIRMED: User has been confirmed. EXTERNAL_PROVIDER: User signed in with a
   * third-party IdP. RESET_REQUIRED: User is confirmed, but the user must request a code and reset
   * their password before they can sign in. FORCE_CHANGE_PASSWORD: The user is confirmed and the
   * user can sign in using a temporary password, but on first sign-in, the user must change their
   * password to a new value before doing anything else. The statuses ARCHIVED, UNKNOWN, and
   * COMPROMISED are no longer used.
   */
  userStatus?: UserStatus;
  /** The user's MFA configuration. */
  mfaOptions?: MfaOptionType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userTypeSchema: Schema<UserType> = s.object<UserType>(
  {
    username: s.optional(s.string()),
    attributes: s.optional(s.array(s.lazy(() => attributeTypeSchema))),
    userCreateDate: s.optional(s.dateTime()),
    userLastModifiedDate: s.optional(s.dateTime()),
    enabled: s.optional(s.boolean()),
    userStatus: s.optional(s.lazy(() => userStatusSchema)),
    mfaOptions: s.optional(s.array(s.lazy(() => mfaOptionTypeSchema))),
    _keysMap: {
      username: "Username",
      attributes: "Attributes",
      userCreateDate: "UserCreateDate",
      userLastModifiedDate: "UserLastModifiedDate",
      enabled: "Enabled",
      userStatus: "UserStatus",
      mfaOptions: "MFAOptions",
    },
  },
  { additionalProperties: s.json() },
);
