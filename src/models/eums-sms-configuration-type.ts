import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EumsSmsConfigurationType = {
  /**
   * The ARN of the IAM role that Amazon Cognito assumes to send SMS messages through Amazon Web
   * Services End User Messaging SMS. The role must grant permission to call the
   * sms-voice:SendTextMessage operation.
   */
  callerArn: string;
  /**
   * The external ID that Amazon Cognito includes when it assumes the CallerArn role. Use this value
   * as a condition in the role trust policy to prevent the confused deputy problem.
   */
  externalId?: string;
  /**
   * The origination identity that Amazon Web Services End User Messaging SMS uses to send messages
   * to your users. This value can be one of the following: A phone number – A long code, toll-free
   * number, or short code that is assigned to your account. A sender ID – An alphabetic name that
   * identifies the message sender in supported countries. A phone pool – A group of phone numbers
   * that Amazon Web Services End User Messaging SMS selects from when it sends messages. You can
   * provide an E.164 phone number or the ARN of the phone number, sender ID, or phone pool. Amazon
   * Web Services End User Messaging SM
   */
  originationIdentity?: string;
  /**
   * The name of the Amazon Web Services End User Messaging SMS configuration set that Amazon
   * Cognito applies to messages, for logging and event destinations. If you omit this member,
   * Amazon Cognito sends messages without applying a configuration set.
   */
  configurationSetName?: string;
  /**
   * The principal entity ID required by India's Distributed Ledger Technology (DLT) regulations for
   * SMS messages.
   */
  inEntityId?: string;
  /**
   * The registered template ID for the message template required by India's DLT regulations for SMS
   * messages.
   */
  inTemplateId?: string;
  /**
   * The Amazon Web Services Region of the Amazon Web Services End User Messaging SMS resources that
   * Amazon Cognito uses to send messages. Amazon Web Services End User Messaging SMS must be
   * available in your user pool's Region. If you omit this parameter, Amazon Cognito uses the same
   * Region as your user pool. You can also set this parameter to your user pool's Region
   * explicitly. Amazon Cognito rejects any other value with an InvalidParameterException.
   */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eumsSmsConfigurationTypeSchema: Schema<EumsSmsConfigurationType> =
  s.object<EumsSmsConfigurationType>(
    {
      callerArn: s.string(),
      externalId: s.optional(s.string()),
      originationIdentity: s.optional(s.string()),
      configurationSetName: s.optional(s.string()),
      inEntityId: s.optional(s.string()),
      inTemplateId: s.optional(s.string()),
      region: s.optional(s.string()),
      _keysMap: {
        callerArn: "CallerArn",
        externalId: "ExternalId",
        originationIdentity: "OriginationIdentity",
        configurationSetName: "ConfigurationSetName",
        inEntityId: "InEntityId",
        inTemplateId: "InTemplateId",
        region: "Region",
      },
    },
    { additionalProperties: s.json() },
  );
