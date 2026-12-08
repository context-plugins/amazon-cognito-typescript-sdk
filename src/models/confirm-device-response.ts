import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfirmDeviceResponse = {
  /**
   * When true, your user must confirm that they want to remember the device. Prompt the user for an
   * answer. When false, immediately sets the device as remembered and eligible for device
   * authentication. You can configure your user pool to always remember devices, in which case this
   * response is false, or to allow users to opt in, in which case this response is true. Configure
   * this option under Device tracking in the Sign-in menu of your user pool.
   */
  userConfirmationNecessary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confirmDeviceResponseSchema: Schema<ConfirmDeviceResponse> = s.object<ConfirmDeviceResponse>(
  {
    userConfirmationNecessary: s.optional(s.boolean()),
    _keysMap: {
      userConfirmationNecessary: "UserConfirmationNecessary",
    },
  },
  { additionalProperties: s.json() },
);
