import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateSoftwareTokenRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin. You can provide either an access token or a
   * session ID in the request.
   */
  accessToken?: string;
  /**
   * The session identifier that maintains the state of authentication requests and challenge
   * responses. In AssociateSoftwareToken, this is the session ID from a successful sign-in. You can
   * provide either an access token or a session ID in the request.
   */
  session?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSoftwareTokenRequestSchema: Schema<AssociateSoftwareTokenRequest> =
  s.object<AssociateSoftwareTokenRequest>(
    {
      accessToken: s.optional(s.string()),
      session: s.optional(s.string()),
      _keysMap: {
        accessToken: "AccessToken",
        session: "Session",
      },
    },
    { additionalProperties: s.json() },
  );
