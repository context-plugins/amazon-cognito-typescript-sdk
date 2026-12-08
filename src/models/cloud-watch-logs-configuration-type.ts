import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLogsConfigurationType = {
  /**
   * The Amazon Resource Name (arn) of a CloudWatch Logs log group where your user pool sends logs.
   * The log group must not be encrypted with Key Management Service and must be in the same Amazon
   * Web Services account as your user pool. To send logs to log groups with a resource policy of a
   * size greater than 5120 characters, configure a log group with a path that starts with
   * /aws/vendedlogs. For more information, see Enabling logging from certain Amazon Web Services
   * services.
   */
  logGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogsConfigurationTypeSchema: Schema<CloudWatchLogsConfigurationType> =
  s.object<CloudWatchLogsConfigurationType>(
    {
      logGroupArn: s.optional(s.string()),
      _keysMap: {
        logGroupArn: "LogGroupArn",
      },
    },
    { additionalProperties: s.json() },
  );
