import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoSyncInternalErrorExceptionError = {
  /** Message returned by InternalErrorException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoSyncInternalErrorExceptionErrorSchema: Schema<CognitoSyncInternalErrorExceptionError> =
  s.object<CognitoSyncInternalErrorExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
