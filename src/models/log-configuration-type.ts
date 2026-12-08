import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLogsConfigurationTypeSchema,
  type CloudWatchLogsConfigurationType,
} from "./cloud-watch-logs-configuration-type.js";
import { eventSourceSchema, type EventSource } from "./event-source.js";
import {
  firehoseConfigurationTypeSchema,
  type FirehoseConfigurationType,
} from "./firehose-configuration-type.js";
import { logLevelEnumSchema, type LogLevelEnum } from "./log-level-enum.js";
import { s3ConfigurationTypeSchema, type S3ConfigurationType } from "./s3-configuration-type.js";

export type LogConfigurationType = {
  /**
   * The errorlevel selection of logs that a user pool sends for detailed activity logging. To send
   * userNotification activity with information about message delivery, choose ERROR with
   * CloudWatchLogsConfiguration. To send userAuthEvents activity with user logs from threat
   * protection with the Plus feature plan, choose INFO with one of CloudWatchLogsConfiguration,
   * FirehoseConfiguration, or S3Configuration.
   */
  logLevel: LogLevelEnum;
  /**
   * The source of events that your user pool sends for logging. To send error-level logs about user
   * notification activity, set to userNotification. To send info-level logs about threat-protection
   * user activity in user pools with the Plus feature plan, set to userAuthEvents.
   */
  eventSource: EventSource;
  cloudWatchLogsConfiguration?: CloudWatchLogsConfigurationType;
  s3Configuration?: S3ConfigurationType;
  firehoseConfiguration?: FirehoseConfigurationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logConfigurationTypeSchema: Schema<LogConfigurationType> = s.object<LogConfigurationType>(
  {
    logLevel: logLevelEnumSchema,
    eventSource: eventSourceSchema,
    cloudWatchLogsConfiguration: s.optional(s.lazy(() => cloudWatchLogsConfigurationTypeSchema)),
    s3Configuration: s.optional(s.lazy(() => s3ConfigurationTypeSchema)),
    firehoseConfiguration: s.optional(s.lazy(() => firehoseConfigurationTypeSchema)),
    _keysMap: {
      logLevel: "LogLevel",
      eventSource: "EventSource",
      cloudWatchLogsConfiguration: "CloudWatchLogsConfiguration",
      s3Configuration: "S3Configuration",
      firehoseConfiguration: "FirehoseConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
