import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  passwordHashingAlgorithmSchema,
  type PasswordHashingAlgorithm,
} from "./password-hashing-algorithm.js";

export type CreateUserImportJobRequest = {
  /** A friendly name for the user import job. */
  jobName: string;
  /** The ID of the user pool that you want to import users into. */
  userPoolId: string;
  /**
   * You must specify an IAM role that has permission to log import-job results to Amazon CloudWatch
   * Logs. This parameter is the ARN of that role.
   */
  cloudWatchLogsRoleArn: string;
  /**
   * The password hashing algorithm used to generate the hashes in the CSV file for this import job.
   * Valid values: BCRYPT | SCRYPT | ARGON2ID | PBKDF2_SHA256
   */
  passwordHashingAlgorithm?: PasswordHashingAlgorithm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserImportJobRequestSchema: Schema<CreateUserImportJobRequest> =
  s.object<CreateUserImportJobRequest>(
    {
      jobName: s.string(),
      userPoolId: s.string(),
      cloudWatchLogsRoleArn: s.string(),
      passwordHashingAlgorithm: s.optional(s.lazy(() => passwordHashingAlgorithmSchema)),
      _keysMap: {
        jobName: "JobName",
        userPoolId: "UserPoolId",
        cloudWatchLogsRoleArn: "CloudWatchLogsRoleArn",
        passwordHashingAlgorithm: "PasswordHashingAlgorithm",
      },
    },
    { additionalProperties: s.json() },
  );
