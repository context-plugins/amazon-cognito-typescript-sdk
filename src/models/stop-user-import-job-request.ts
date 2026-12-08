import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopUserImportJobRequest = {
  /** The ID of the user pool that you want to stop. */
  userPoolId: string;
  /** The ID of a running user import job. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopUserImportJobRequestSchema: Schema<StopUserImportJobRequest> =
  s.object<StopUserImportJobRequest>(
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
