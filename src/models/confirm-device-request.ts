import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deviceSecretVerifierConfigTypeSchema,
  type DeviceSecretVerifierConfigType,
} from "./device-secret-verifier-config-type.js";

export type ConfirmDeviceRequest = {
  /**
   * A valid access token that Amazon Cognito issued to the currently signed-in user. Must include a
   * scope claim for aws.cognito.signin.user.admin.
   */
  accessToken: string;
  /** The unique identifier, or device key, of the device that you want to update the status for. */
  deviceKey: string;
  deviceSecretVerifierConfig?: DeviceSecretVerifierConfigType;
  /** A friendly name for the device, for example MyMobilePhone. */
  deviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confirmDeviceRequestSchema: Schema<ConfirmDeviceRequest> = s.object<ConfirmDeviceRequest>(
  {
    accessToken: s.string(),
    deviceKey: s.string(),
    deviceSecretVerifierConfig: s.optional(s.lazy(() => deviceSecretVerifierConfigTypeSchema)),
    deviceName: s.optional(s.string()),
    _keysMap: {
      accessToken: "AccessToken",
      deviceKey: "DeviceKey",
      deviceSecretVerifierConfig: "DeviceSecretVerifierConfig",
      deviceName: "DeviceName",
    },
  },
  { additionalProperties: s.json() },
);
