import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageTemplateType = {
  /** The message template for SMS messages. */
  smsMessage?: string;
  /**
   * The message template for email messages. EmailMessage is allowed only if EmailSendingAccount is
   * DEVELOPER.
   */
  emailMessage?: string;
  /**
   * The subject line for email messages. EmailSubject is allowed only if EmailSendingAccount is
   * DEVELOPER.
   */
  emailSubject?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageTemplateTypeSchema: Schema<MessageTemplateType> = s.object<MessageTemplateType>(
  {
    smsMessage: s.optional(s.string()),
    emailMessage: s.optional(s.string()),
    emailSubject: s.optional(s.string()),
    _keysMap: {
      smsMessage: "SMSMessage",
      emailMessage: "EmailMessage",
      emailSubject: "EmailSubject",
    },
  },
  { additionalProperties: s.json() },
);
