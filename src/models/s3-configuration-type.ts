import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ConfigurationType = {
  /** The ARN of an Amazon S3 bucket that's the destination for threat protection log export. */
  bucketArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ConfigurationTypeSchema: Schema<S3ConfigurationType> = s.object<S3ConfigurationType>(
  {
    bucketArn: s.optional(s.string()),
    _keysMap: {
      bucketArn: "BucketArn",
    },
  },
  { additionalProperties: s.json() },
);
