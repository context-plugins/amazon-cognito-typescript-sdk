import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartWebAuthnRegistrationRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startWebAuthnRegistrationRequestSchema: Schema<StartWebAuthnRegistrationRequest> =
  s.object<StartWebAuthnRegistrationRequest>(
    {
      accessToken: s.string(),
      _keysMap: {
        accessToken: "AccessToken",
      },
    },
    { additionalProperties: s.json() },
  );
