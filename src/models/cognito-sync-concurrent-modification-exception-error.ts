import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoSyncConcurrentModificationExceptionError = {
  /** The message returned by a ConcurrentModicationException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoSyncConcurrentModificationExceptionErrorSchema: Schema<CognitoSyncConcurrentModificationExceptionError> =
  s.object<CognitoSyncConcurrentModificationExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
