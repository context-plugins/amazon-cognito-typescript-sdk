import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the user import job. One of the following: Created - The job was created but not
 * started. Pending - A transition state. You have started the job, but it has not begun importing
 * users yet. InProgress - The job has started, and users are being imported. Stopping - You have
 * stopped the job, but the job has not stopped importing users yet. Stopped - You have stopped the
 * job, and the job has stopped importing users. Succeeded - The job has completed successfully.
 * Failed - The job has stopped due to an error. Expired - You created a job, but did not start the
 * job within 24-48 hours. Al
 */
export const Status = {
  Created: "Created",
  Pending: "Pending",
  InProgress: "InProgress",
  Stopping: "Stopping",
  Expired: "Expired",
  Stopped: "Stopped",
  Failed: "Failed",
  Succeeded: "Succeeded",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
