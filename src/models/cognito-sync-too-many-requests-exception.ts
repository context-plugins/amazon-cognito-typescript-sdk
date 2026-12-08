import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoSyncTooManyRequestsException = {
  /** Message returned by a TooManyRequestsException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoSyncTooManyRequestsExceptionSchema: Schema<CognitoSyncTooManyRequestsException> =
  s.object<CognitoSyncTooManyRequestsException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
