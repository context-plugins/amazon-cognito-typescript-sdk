import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodeMismatchException = {
  /** The message provided when the code mismatch exception is thrown. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeMismatchExceptionSchema: Schema<CodeMismatchException> = s.object<CodeMismatchException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
