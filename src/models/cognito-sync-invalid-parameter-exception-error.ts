import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CognitoSyncInvalidParameterExceptionError = {
  /** Message returned by InvalidParameterException. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cognitoSyncInvalidParameterExceptionErrorSchema: Schema<CognitoSyncInvalidParameterExceptionError> =
  s.object<CognitoSyncInvalidParameterExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
