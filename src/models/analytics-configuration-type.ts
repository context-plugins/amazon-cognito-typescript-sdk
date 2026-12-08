import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AnalyticsConfigurationType = {
  /** Your Amazon Pinpoint project ID. */
  applicationId?: string;
  /**
   * The Amazon Resource Name (ARN) of an Amazon Pinpoint project that you want to connect to your
   * user pool app client. Amazon Cognito publishes events to the Amazon Pinpoint project that
   * ApplicationArn declares. You can also configure your application to pass an endpoint ID in the
   * AnalyticsMetadata parameter of sign-in operations. The endpoint ID is information about the
   * destination for push notifications
   */
  applicationArn?: string;
  /**
   * The ARN of an Identity and Access Management role that has the permissions required for Amazon
   * Cognito to publish events to Amazon Pinpoint analytics.
   */
  roleArn?: string;
  /**
   * The external ID of the role that Amazon Cognito assumes to send analytics data to Amazon
   * Pinpoint.
   */
  externalId?: string;
  /**
   * If UserDataShared is true, Amazon Cognito includes user data in the events that it publishes to
   * Amazon Pinpoint analytics.
   */
  userDataShared?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analyticsConfigurationTypeSchema: Schema<AnalyticsConfigurationType> =
  s.object<AnalyticsConfigurationType>(
    {
      applicationId: s.optional(s.string()),
      applicationArn: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      externalId: s.optional(s.string()),
      userDataShared: s.optional(s.boolean()),
      _keysMap: {
        applicationId: "ApplicationId",
        applicationArn: "ApplicationArn",
        roleArn: "RoleArn",
        externalId: "ExternalId",
        userDataShared: "UserDataShared",
      },
    },
    { additionalProperties: s.json() },
  );
