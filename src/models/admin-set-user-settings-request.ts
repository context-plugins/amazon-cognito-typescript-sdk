import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mfaOptionTypeSchema, type MfaOptionType } from "./mfa-option-type.js";

export type AdminSetUserSettingsRequest = {
  /** The ID of the user pool that contains the user whose options you're setting. */
  userPoolId: string;
  /**
   * The name of the user that you want to query or modify. The value of this parameter is typically
   * your user's username, but it can be any of their alias attributes. If username isn't an alias
   * attribute in your user pool, this value must be the sub of a local user or the username of a
   * user from a third-party IdP.
   */
  username: string;
  /** You can use this parameter only to set an SMS configuration that uses SMS for delivery. */
  mfaOptions: MfaOptionType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const adminSetUserSettingsRequestSchema: Schema<AdminSetUserSettingsRequest> =
  s.object<AdminSetUserSettingsRequest>(
    {
      userPoolId: s.string(),
      username: s.string(),
      mfaOptions: s.array(s.lazy(() => mfaOptionTypeSchema)),
      _keysMap: {
        userPoolId: "UserPoolId",
        username: "Username",
        mfaOptions: "MFAOptions",
      },
    },
    { additionalProperties: s.json() },
  );
