import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceSecretVerifierConfigType = {
  /** A password verifier for a user's device. Used in SRP authentication. */
  passwordVerifier?: string;
  /** The salt that you want to use in SRP authentication with the user's device. */
  salt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceSecretVerifierConfigTypeSchema: Schema<DeviceSecretVerifierConfigType> =
  s.object<DeviceSecretVerifierConfigType>(
    {
      passwordVerifier: s.optional(s.string()),
      salt: s.optional(s.string()),
      _keysMap: {
        passwordVerifier: "PasswordVerifier",
        salt: "Salt",
      },
    },
    { additionalProperties: s.json() },
  );
