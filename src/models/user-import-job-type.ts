import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  passwordHashingAlgorithmSchema,
  type PasswordHashingAlgorithm,
} from "./password-hashing-algorithm.js";
import { statusSchema, type Status } from "./status.js";

export type UserImportJobType = {
  /** The friendly name of the user import job. */
  jobName?: string;
  /** The ID of the user import job. */
  jobId?: string;
  /** The ID of the user pool that the users are being imported into. */
  userPoolId?: string;
  /** The pre-signed URL target for uploading the CSV file. */
  preSignedUrl?: string;
  /**
   * The date and time when the item was created. Amazon Cognito returns this timestamp in UNIX
   * epoch time format. Your SDK might render the output in a human-readable format like ISO 8601 or
   * a Java Date object.
   */
  creationDate?: Date;
  /** The date when the user import job was started. */
  startDate?: Date;
  /** The date when the user import job was completed. */
  completionDate?: Date;
  /**
   * The status of the user import job. One of the following: Created - The job was created but not
   * started. Pending - A transition state. You have started the job, but it has not begun importing
   * users yet. InProgress - The job has started, and users are being imported. Stopping - You have
   * stopped the job, but the job has not stopped importing users yet. Stopped - You have stopped
   * the job, and the job has stopped importing users. Succeeded - The job has completed
   * successfully. Failed - The job has stopped due to an error. Expired - You created a job, but
   * did not start the job within 24-48 hours. Al
   */
  status?: Status;
  /**
   * The role Amazon Resource Name (ARN) for the Amazon CloudWatch Logging role for the user import
   * job. For more information, see "Creating the CloudWatch Logs IAM Role" in the Amazon Cognito
   * Developer Guide.
   */
  cloudWatchLogsRoleArn?: string;
  /** The number of users that were successfully imported. */
  importedUsers?: number;
  /** The number of users that were skipped. */
  skippedUsers?: number;
  /** The number of users that couldn't be imported. */
  failedUsers?: number;
  /** The message returned when the user import job is completed. */
  completionMessage?: string;
  /**
   * The password hashing algorithm used to generate the hashes in the CSV file for this import job.
   * Valid values: BCRYPT | SCRYPT | ARGON2ID | PBKDF2_SHA256
   */
  passwordHashingAlgorithm?: PasswordHashingAlgorithm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userImportJobTypeSchema: Schema<UserImportJobType> = s.object<UserImportJobType>(
  {
    jobName: s.optional(s.string()),
    jobId: s.optional(s.string()),
    userPoolId: s.optional(s.string()),
    preSignedUrl: s.optional(s.string()),
    creationDate: s.optional(s.dateTime()),
    startDate: s.optional(s.dateTime()),
    completionDate: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusSchema)),
    cloudWatchLogsRoleArn: s.optional(s.string()),
    importedUsers: s.optional(s.int()),
    skippedUsers: s.optional(s.int()),
    failedUsers: s.optional(s.int()),
    completionMessage: s.optional(s.string()),
    passwordHashingAlgorithm: s.optional(s.lazy(() => passwordHashingAlgorithmSchema)),
    _keysMap: {
      jobName: "JobName",
      jobId: "JobId",
      userPoolId: "UserPoolId",
      preSignedUrl: "PreSignedUrl",
      creationDate: "CreationDate",
      startDate: "StartDate",
      completionDate: "CompletionDate",
      status: "Status",
      cloudWatchLogsRoleArn: "CloudWatchLogsRoleArn",
      importedUsers: "ImportedUsers",
      skippedUsers: "SkippedUsers",
      failedUsers: "FailedUsers",
      completionMessage: "CompletionMessage",
      passwordHashingAlgorithm: "PasswordHashingAlgorithm",
    },
  },
  { additionalProperties: s.json() },
);
