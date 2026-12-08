import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VerifySoftwareTokenRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken?: string;
  /** The session ID from an AssociateSoftwareToken request. */
  session?: string;
  /** A TOTP that the user generated in their configured authenticator app. */
  userCode: string;
  /** A friendly name for the device that's running the TOTP authenticator. */
  friendlyDeviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifySoftwareTokenRequestSchema: Schema<VerifySoftwareTokenRequest> =
  s.object<VerifySoftwareTokenRequest>(
    {
      accessToken: s.optional(s.string()),
      session: s.optional(s.string()),
      userCode: s.string(),
      friendlyDeviceName: s.optional(s.string()),
      _keysMap: {
        accessToken: "AccessToken",
        session: "Session",
        userCode: "UserCode",
        friendlyDeviceName: "FriendlyDeviceName",
      },
    },
    { additionalProperties: s.json() },
  );
