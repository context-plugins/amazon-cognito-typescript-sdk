import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The errorlevel selection of logs that a user pool sends for detailed activity logging. To send
 * userNotification activity with information about message delivery, choose ERROR with
 * CloudWatchLogsConfiguration. To send userAuthEvents activity with user logs from threat
 * protection with the Plus feature plan, choose INFO with one of CloudWatchLogsConfiguration,
 * FirehoseConfiguration, or S3Configuration.
 */
export const LogLevelEnum = {
  Error: "ERROR",
  Info: "INFO",
} as const;
export type LogLevelEnum = (typeof LogLevelEnum)[keyof typeof LogLevelEnum] | (string & {});

export const logLevelEnumSchema: EnumSchema<LogLevelEnum> = s.enumOf<LogLevelEnum>(LogLevelEnum);
