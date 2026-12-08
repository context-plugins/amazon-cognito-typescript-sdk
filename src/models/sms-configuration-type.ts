import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eumsSmsConfigurationTypeSchema,
  type EumsSmsConfigurationType,
} from "./eums-sms-configuration-type.js";

export type SmsConfigurationType = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon SNS caller. This is the ARN of the IAM role in
   * your Amazon Web Services account that Amazon Cognito will use to send SMS messages. SMS
   * messages are subject to a spending limit.
   */
  snsCallerArn?: string;
  /**
   * The external ID provides additional security for your IAM role. You can use an ExternalId with
   * the IAM role that you use with Amazon SNS to send SMS messages for your user pool. If you
   * provide an ExternalId, your Amazon Cognito user pool includes it in the request to assume your
   * IAM role. You can configure the role trust policy to require that Amazon Cognito, and any
   * principal, provide the ExternalID. If you use the Amazon Cognito Management Console to create a
   * role for SMS multi-factor authentication (MFA), Amazon Cognito creates a role with the required
   * permissions and a trust policy that de
   */
  externalId?: string;
  /**
   * The Amazon Web Services Region to use with Amazon SNS integration. You can choose the same
   * Region as your user pool, or a supported Legacy Amazon SNS alternate Region. Amazon Cognito
   * resources in the Asia Pacific (Seoul) Amazon Web Services Region must use your Amazon SNS
   * configuration in the Asia Pacific (Tokyo) Region. For more information, see SMS message
   * settings for Amazon Cognito user pools.
   */
  snsRegion?: string;
  eumsSms?: EumsSmsConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsConfigurationTypeSchema: Schema<SmsConfigurationType> = s.object<SmsConfigurationType>(
  {
    snsCallerArn: s.optional(s.string()),
    externalId: s.optional(s.string()),
    snsRegion: s.optional(s.string()),
    eumsSms: s.optional(s.lazy(() => eumsSmsConfigurationTypeSchema)),
    _keysMap: {
      snsCallerArn: "SnsCallerArn",
      externalId: "ExternalId",
      snsRegion: "SnsRegion",
      eumsSms: "EumsSms",
    },
  },
  { additionalProperties: s.json() },
);
