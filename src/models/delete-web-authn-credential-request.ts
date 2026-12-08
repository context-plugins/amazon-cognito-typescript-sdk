import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWebAuthnCredentialRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** The unique identifier of the passkey that you want to delete. */
  credentialId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWebAuthnCredentialRequestSchema: Schema<DeleteWebAuthnCredentialRequest> =
  s.object<DeleteWebAuthnCredentialRequest>(
    {
      accessToken: s.string(),
      credentialId: s.string(),
      _keysMap: {
        accessToken: "AccessToken",
        credentialId: "CredentialId",
      },
    },
    { additionalProperties: s.json() },
  );
