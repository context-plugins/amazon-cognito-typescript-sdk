import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartUserImportJobRequest = {
  /** The ID of the user pool that you want to start importing users into. */
  userPoolId: string;
  /** The ID of a user import job that you previously created. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startUserImportJobRequestSchema: Schema<StartUserImportJobRequest> =
  s.object<StartUserImportJobRequest>(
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
