import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FirehoseConfigurationType = {
  /**
   * The ARN of an Amazon Data Firehose stream that's the destination for threat protection log
   * export.
   */
  streamArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firehoseConfigurationTypeSchema: Schema<FirehoseConfigurationType> =
  s.object<FirehoseConfigurationType>(
    {
      streamArn: s.optional(s.string()),
      _keysMap: {
        streamArn: "StreamArn",
      },
    },
    { additionalProperties: s.json() },
  );
