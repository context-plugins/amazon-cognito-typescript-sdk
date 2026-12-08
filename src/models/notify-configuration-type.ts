import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notifyEmailTypeSchema, type NotifyEmailType } from "./notify-email-type.js";

export type NotifyConfigurationType = {
  /**
   * The email address that sends the email message. The address must be either individually
   * verified with Amazon Simple Email Service, or from a domain that has been verified with Amazon
   * SES.
   */
  from?: string;
  /**
   * The reply-to email address of an email template. Can be an email address in the format
   * admin@example.com or Administrator .
   */
  replyTo?: string;
  /**
   * The Amazon Resource Name (ARN) of the identity that is associated with the sending
   * authorization policy. This identity permits Amazon Cognito to send for the email address
   * specified in the From parameter.
   */
  sourceArn: string;
  blockEmail?: NotifyEmailType;
  noActionEmail?: NotifyEmailType;
  mfaEmail?: NotifyEmailType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notifyConfigurationTypeSchema: Schema<NotifyConfigurationType> =
  s.object<NotifyConfigurationType>(
    {
      from: s.optional(s.string()),
      replyTo: s.optional(s.string()),
      sourceArn: s.string(),
      blockEmail: s.optional(s.lazy(() => notifyEmailTypeSchema)),
      noActionEmail: s.optional(s.lazy(() => notifyEmailTypeSchema)),
      mfaEmail: s.optional(s.lazy(() => notifyEmailTypeSchema)),
      _keysMap: {
        from: "From",
        replyTo: "ReplyTo",
        sourceArn: "SourceArn",
        blockEmail: "BlockEmail",
        noActionEmail: "NoActionEmail",
        mfaEmail: "MfaEmail",
      },
    },
    { additionalProperties: s.json() },
  );
