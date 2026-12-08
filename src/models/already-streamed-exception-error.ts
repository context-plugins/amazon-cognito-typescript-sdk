import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AlreadyStreamedExceptionError = {
  /** The message associated with the AlreadyStreamedException exception. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alreadyStreamedExceptionErrorSchema: Schema<AlreadyStreamedExceptionError> =
  s.object<AlreadyStreamedExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
