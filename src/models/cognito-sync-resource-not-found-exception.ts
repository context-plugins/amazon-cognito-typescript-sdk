import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoSyncResourceNotFoundException = {
  /** Message returned by a ResourceNotFoundException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoSyncResourceNotFoundExceptionSchema: Schema<CognitoSyncResourceNotFoundException> =
  s.object<CognitoSyncResourceNotFoundException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
