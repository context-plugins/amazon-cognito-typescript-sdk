import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoSyncConcurrentModificationException = {
  /** The message returned by a ConcurrentModicationException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoSyncConcurrentModificationExceptionSchema: Schema<CognitoSyncConcurrentModificationException> =
  s.object<CognitoSyncConcurrentModificationException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
