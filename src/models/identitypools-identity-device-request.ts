import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { platformSchema, type Platform } from "./platform.js";

export type IdentitypoolsIdentityDeviceRequest = {
  /** The SNS platform type (e.g. GCM, SDM, APNS, APNS_SANDBOX). */
  platform: Platform;
  /** The push token. */
  token: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitypoolsIdentityDeviceRequestSchema: Schema<IdentitypoolsIdentityDeviceRequest> =
  s.object<IdentitypoolsIdentityDeviceRequest>(
    {
      platform: platformSchema,
      token: s.string(),
      _keysMap: {
        platform: "Platform",
        token: "Token",
      },
    },
    { additionalProperties: s.json() },
  );
