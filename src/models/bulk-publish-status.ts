import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the last bulk publish operation, valid values are: NOT_STARTED - No bulk publish has
 * been requested for this identity pool IN_PROGRESS - Data is being published to the configured
 * stream SUCCEEDED - All data for the identity pool has been published to the configured stream
 * FAILED - Some portion of the data has failed to publish, check FailureMessage for the cause.
 */
export const BulkPublishStatus = {
  NotStarted: "NOT_STARTED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type BulkPublishStatus = (typeof BulkPublishStatus)[keyof typeof BulkPublishStatus] | (string & {});

export const bulkPublishStatusSchema: EnumSchema<BulkPublishStatus> =
  s.enumOf<BulkPublishStatus>(BulkPublishStatus);
