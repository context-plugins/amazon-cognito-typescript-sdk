import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartWebAuthnRegistrationResponse = {
  /**
   * The information that a user can provide in their request to register with their passkey
   * provider.
   */
  credentialCreationOptions: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startWebAuthnRegistrationResponseSchema: Schema<StartWebAuthnRegistrationResponse> =
  s.object<StartWebAuthnRegistrationResponse>(
    {
      credentialCreationOptions: s.record(s.string(), s.unknown()),
      _keysMap: {
        credentialCreationOptions: "CredentialCreationOptions",
      },
    },
    { additionalProperties: s.json() },
  );
