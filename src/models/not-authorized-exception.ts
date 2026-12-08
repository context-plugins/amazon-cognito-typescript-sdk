import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotAuthorizedException = {
  /** The message returned when the Amazon Cognito service returns a not authorized exception. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notAuthorizedExceptionSchema: Schema<NotAuthorizedException> = s.object<NotAuthorizedException>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
