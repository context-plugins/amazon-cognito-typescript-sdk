import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsernameConfigurationType = {
  /**
   * Specifies whether user name case sensitivity will be applied for all users in the user pool
   * through Amazon Cognito APIs. For most use cases, set case sensitivity to False (case
   * insensitive) as a best practice. When usernames and email addresses are case insensitive, users
   * can sign in as the same user when they enter a different capitalization of their user name.
   * Valid values include: true Enables case sensitivity for all username input. When this option is
   * set to true, users must sign in using the exact capitalization of their given username, such as
   * “UserName”. This is the default value. fals
   */
  caseSensitive: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usernameConfigurationTypeSchema: Schema<UsernameConfigurationType> =
  s.object<UsernameConfigurationType>(
    {
      caseSensitive: s.boolean(),
      _keysMap: {
        caseSensitive: "CaseSensitive",
      },
    },
    { additionalProperties: s.json() },
  );
