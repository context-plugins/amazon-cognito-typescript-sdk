import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceKeyExistsException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceKeyExistsExceptionSchema: Schema<DeviceKeyExistsException> =
  s.object<DeviceKeyExistsException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
