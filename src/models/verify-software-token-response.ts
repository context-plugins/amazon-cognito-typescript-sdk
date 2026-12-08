import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusVerifySoftwareTokenResponseSchema,
  type StatusVerifySoftwareTokenResponse,
} from "./status-verify-software-token-response.js";

export type VerifySoftwareTokenResponse = {
  /**
   * Amazon Cognito can accept or reject the code that you provide. This response parameter
   * indicates the success of TOTP verification. Some reasons that this operation might return an
   * error are clock skew on the user's device and excessive retries.
   */
  status?: StatusVerifySoftwareTokenResponse;
  /**
   * This session ID satisfies an MFA_SETUP challenge. Supply the session ID in your challenge
   * response.
   */
  session?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verifySoftwareTokenResponseSchema: Schema<VerifySoftwareTokenResponse> =
  s.object<VerifySoftwareTokenResponse>(
    {
      status: s.optional(s.lazy(() => statusVerifySoftwareTokenResponseSchema)),
      session: s.optional(s.string()),
      _keysMap: {
        status: "Status",
        session: "Session",
      },
    },
    { additionalProperties: s.json() },
  );
