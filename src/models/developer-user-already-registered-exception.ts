import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeveloperUserAlreadyRegisteredException = {
  /** This developer user identifier is already registered with Cognito. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const developerUserAlreadyRegisteredExceptionSchema: Schema<DeveloperUserAlreadyRegisteredException> =
  s.object<DeveloperUserAlreadyRegisteredException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
