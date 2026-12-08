import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeviceConfigurationType = {
  /**
   * When true, a remembered device can sign in with device authentication instead of SMS and
   * time-based one-time password (TOTP) factors for multi-factor authentication (MFA). Whether or
   * not ChallengeRequiredOnNewDevice is true, users who sign in with devices that have not been
   * confirmed or remembered must still provide a second factor in a user pool that requires MFA.
   */
  challengeRequiredOnNewDevice?: boolean;
  /**
   * When true, Amazon Cognito doesn't automatically remember a user's device when your app sends a
   * ConfirmDevice API request. In your app, create a prompt for your user to choose whether they
   * want to remember their device. Return the user's choice in an UpdateDeviceStatus API request.
   * When DeviceOnlyRememberedOnUserPrompt is false, Amazon Cognito immediately remembers devices
   * that you register in a ConfirmDevice API request.
   */
  deviceOnlyRememberedOnUserPrompt?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceConfigurationTypeSchema: Schema<DeviceConfigurationType> =
  s.object<DeviceConfigurationType>(
    {
      challengeRequiredOnNewDevice: s.optional(s.boolean()),
      deviceOnlyRememberedOnUserPrompt: s.optional(s.boolean()),
      _keysMap: {
        challengeRequiredOnNewDevice: "ChallengeRequiredOnNewDevice",
        deviceOnlyRememberedOnUserPrompt: "DeviceOnlyRememberedOnUserPrompt",
      },
    },
    { additionalProperties: s.json() },
  );
