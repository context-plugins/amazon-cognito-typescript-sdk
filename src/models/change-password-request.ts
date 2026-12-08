import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChangePasswordRequest = {
  /**
   * The user's previous password. Required if the user has a password. If the user has no password
   * and only signs in with passwordless authentication options, you can omit this parameter.
   */
  previousPassword?: string;
  /** A new password that you prompted the user to enter in your application. */
  proposedPassword: string;
  /**
   * A valid access token that Amazon Cognito issued to the user whose password you want to change.
   */
  accessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changePasswordRequestSchema: Schema<ChangePasswordRequest> = s.object<ChangePasswordRequest>(
  {
    previousPassword: s.optional(s.string()),
    proposedPassword: s.string(),
    accessToken: s.string(),
    _keysMap: {
      previousPassword: "PreviousPassword",
      proposedPassword: "ProposedPassword",
      accessToken: "AccessToken",
    },
  },
  { additionalProperties: s.json() },
);
