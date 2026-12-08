import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoSyncTooManyRequestsExceptionError = {
  /** Message returned by a TooManyRequestsException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoSyncTooManyRequestsExceptionErrorSchema: Schema<CognitoSyncTooManyRequestsExceptionError> =
  s.object<CognitoSyncTooManyRequestsExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
