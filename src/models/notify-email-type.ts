import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotifyEmailType = {
  /** The subject of the threat protection email notification. */
  subject: string;
  /**
   * The body of an email notification formatted in HTML. Choose an HtmlBody or a TextBody to send
   * an HTML-formatted or plaintext message, respectively.
   */
  htmlBody?: string;
  /**
   * The body of an email notification formatted in plaintext. Choose an HtmlBody or a TextBody to
   * send an HTML-formatted or plaintext message, respectively.
   */
  textBody?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notifyEmailTypeSchema: Schema<NotifyEmailType> = s.object<NotifyEmailType>(
  {
    subject: s.string(),
    htmlBody: s.optional(s.string()),
    textBody: s.optional(s.string()),
    _keysMap: {
      subject: "Subject",
      htmlBody: "HtmlBody",
      textBody: "TextBody",
    },
  },
  { additionalProperties: s.json() },
);
