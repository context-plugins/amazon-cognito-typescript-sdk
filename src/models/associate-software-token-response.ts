import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateSoftwareTokenResponse = {
  /**
   * A unique generated shared secret code that is used by the TOTP algorithm to generate a one-time
   * code.
   */
  secretCode?: string;
  /**
   * The session identifier that maintains the state of authentication requests and challenge
   * responses.
   */
  session?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSoftwareTokenResponseSchema: Schema<AssociateSoftwareTokenResponse> =
  s.object<AssociateSoftwareTokenResponse>(
    {
      secretCode: s.optional(s.string()),
      session: s.optional(s.string()),
      _keysMap: {
        secretCode: "SecretCode",
        session: "Session",
      },
    },
    { additionalProperties: s.json() },
  );
