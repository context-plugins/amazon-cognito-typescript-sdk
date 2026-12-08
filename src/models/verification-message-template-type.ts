import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultEmailOptionSchema, type DefaultEmailOption } from "./default-email-option.js";

export type VerificationMessageTemplateType = {
  /** The template for SMS messages that Amazon Cognito sends to your users. */
  smsMessage?: string;
  /**
   * The template for email messages that Amazon Cognito sends to your users. You can set an
   * EmailMessage template only if the value of EmailSendingAccount is DEVELOPER. When your
   * EmailSendingAccount is DEVELOPER, your user pool sends email messages with your own Amazon SES
   * configuration.
   */
  emailMessage?: string;
  /**
   * The subject line for the email message template. You can set an EmailSubject template only if
   * the value of EmailSendingAccount is DEVELOPER. When your EmailSendingAccount is DEVELOPER, your
   * user pool sends email messages with your own Amazon SES configuration.
   */
  emailSubject?: string;
  /**
   * The email message template for sending a confirmation link to the user. You can set an
   * EmailMessageByLink template only if the value of EmailSendingAccount is DEVELOPER. When your
   * EmailSendingAccount is DEVELOPER, your user pool sends email messages with your own Amazon SES
   * configuration.
   */
  emailMessageByLink?: string;
  /**
   * The subject line for the email message template for sending a confirmation link to the user.
   * You can set an EmailSubjectByLink template only if the value of EmailSendingAccount is
   * DEVELOPER. When your EmailSendingAccount is DEVELOPER, your user pool sends email messages with
   * your own Amazon SES configuration.
   */
  emailSubjectByLink?: string;
  /**
   * The configuration of verification emails to contain a clickable link or a verification code.
   * For link, your template body must contain link text in the format {##Click here##}. "Click
   * here" in the example is a customizable string. For code, your template body must contain a code
   * placeholder in the format {####}.
   */
  defaultEmailOption?: DefaultEmailOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const verificationMessageTemplateTypeSchema: Schema<VerificationMessageTemplateType> =
  s.object<VerificationMessageTemplateType>(
    {
      smsMessage: s.optional(s.string()),
      emailMessage: s.optional(s.string()),
      emailSubject: s.optional(s.string()),
      emailMessageByLink: s.optional(s.string()),
      emailSubjectByLink: s.optional(s.string()),
      defaultEmailOption: s.optional(s.lazy(() => defaultEmailOptionSchema)),
      _keysMap: {
        smsMessage: "SmsMessage",
        emailMessage: "EmailMessage",
        emailSubject: "EmailSubject",
        emailMessageByLink: "EmailMessageByLink",
        emailSubjectByLink: "EmailSubjectByLink",
        defaultEmailOption: "DefaultEmailOption",
      },
    },
    { additionalProperties: s.json() },
  );
