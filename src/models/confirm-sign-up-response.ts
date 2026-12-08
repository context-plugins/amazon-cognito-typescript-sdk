import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfirmSignUpResponse = {
  /**
   * A session identifier that you can use to immediately sign in the confirmed user. You can
   * automatically sign users in with the one-time password that they provided in a successful
   * ConfirmSignUp request.
   */
  session?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confirmSignUpResponseSchema: Schema<ConfirmSignUpResponse> = s.object<ConfirmSignUpResponse>(
  {
    session: s.optional(s.string()),
    _keysMap: {
      session: "Session",
    },
  },
  { additionalProperties: s.json() },
);
