import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { smsConfigurationTypeSchema, type SmsConfigurationType } from "./sms-configuration-type.js";

export type SmsMfaConfigType = {
  /**
   * The SMS authentication message that will be sent to users with the code they must sign in with.
   * The message must contain the {####} placeholder. Your user pool replaces the placeholder with
   * the MFA code. If this parameter isn't provided, your user pool sends a default message.
   */
  smsAuthenticationMessage?: string;
  smsConfiguration?: SmsConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsMfaConfigTypeSchema: Schema<SmsMfaConfigType> = s.object<SmsMfaConfigType>(
  {
    smsAuthenticationMessage: s.optional(s.string()),
    smsConfiguration: s.optional(s.lazy(() => smsConfigurationTypeSchema)),
    _keysMap: {
      smsAuthenticationMessage: "SmsAuthenticationMessage",
      smsConfiguration: "SmsConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
