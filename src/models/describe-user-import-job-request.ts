import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeUserImportJobRequest = {
  /** The ID of the user pool that's associated with the import job. */
  userPoolId: string;
  /** The Id of the user import job that you want to describe. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserImportJobRequestSchema: Schema<DescribeUserImportJobRequest> =
  s.object<DescribeUserImportJobRequest>(
    {
      userPoolId: s.string(),
      jobId: s.string(),
      _keysMap: {
        userPoolId: "UserPoolId",
        jobId: "JobId",
      },
    },
    { additionalProperties: s.json() },
  );
