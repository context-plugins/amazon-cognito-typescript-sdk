import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Amazon Cognito can accept or reject the code that you provide. This response parameter indicates
 * the success of TOTP verification. Some reasons that this operation might return an error are
 * clock skew on the user's device and excessive retries.
 */
export const StatusVerifySoftwareTokenResponse = {
  Success: "SUCCESS",
  Error: "ERROR",
} as const;
export type StatusVerifySoftwareTokenResponse =
  | (typeof StatusVerifySoftwareTokenResponse)[keyof typeof StatusVerifySoftwareTokenResponse]
  | (string & {});

export const statusVerifySoftwareTokenResponseSchema: EnumSchema<StatusVerifySoftwareTokenResponse> =
  s.enumOf<StatusVerifySoftwareTokenResponse>(StatusVerifySoftwareTokenResponse);
