import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mfaOptionTypeSchema, type MfaOptionType } from "./mfa-option-type.js";

export type SetUserSettingsRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** You can use this parameter only to set an SMS configuration that uses SMS for delivery. */
  mfaOptions: MfaOptionType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setUserSettingsRequestSchema: Schema<SetUserSettingsRequest> = s.object<SetUserSettingsRequest>(
  {
    accessToken: s.string(),
    mfaOptions: s.array(s.lazy(() => mfaOptionTypeSchema)),
    _keysMap: {
      accessToken: "AccessToken",
      mfaOptions: "MFAOptions",
    },
  },
  { additionalProperties: s.json() },
);
