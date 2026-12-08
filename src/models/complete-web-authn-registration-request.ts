import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompleteWebAuthnRegistrationRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** A RegistrationResponseJSON public-key credential response from the user's passkey provider. */
  credential: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const completeWebAuthnRegistrationRequestSchema: Schema<CompleteWebAuthnRegistrationRequest> =
  s.object<CompleteWebAuthnRegistrationRequest>(
    {
      accessToken: s.string(),
      credential: s.record(s.string(), s.unknown()),
      _keysMap: {
        accessToken: "AccessToken",
        credential: "Credential",
      },
    },
    { additionalProperties: s.json() },
  );
