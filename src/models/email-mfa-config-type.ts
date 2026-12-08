import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailMfaConfigType = {
  /**
   * The template for the email messages that your user pool sends to users with codes for MFA and
   * sign-in with email OTPs. The message must contain the {####} placeholder. In the message,
   * Amazon Cognito replaces this placeholder with the code. If you don't provide this parameter,
   * Amazon Cognito sends messages in the default format.
   */
  message?: string;
  /**
   * The subject of the email messages that your user pool sends to users with codes for MFA and
   * email OTP sign-in.
   */
  subject?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailMfaConfigTypeSchema: Schema<EmailMfaConfigType> = s.object<EmailMfaConfigType>(
  {
    message: s.optional(s.string()),
    subject: s.optional(s.string()),
    _keysMap: {
      message: "Message",
      subject: "Subject",
    },
  },
  { additionalProperties: s.json() },
);
